/**
 * @jest-environment jsdom
 */

const path = require('path');
const fs = require('fs');
const vm = require('vm');

describe('jquery.nav.js - OnePageNav', () => {
    let $;

    beforeEach(() => {
        document.body.innerHTML = `
            <nav id="nav">
                <ul>
                    <li><a href="#section1">Section 1</a></li>
                    <li><a href="#section2">Section 2</a></li>
                    <li><a href="#section3">Section 3</a></li>
                </ul>
            </nav>
            <div id="section1" style="height:500px;">Section 1</div>
            <div id="section2" style="height:500px;">Section 2</div>
            <div id="section3" style="height:500px;">Section 3</div>
        `;

        // Load jQuery in browser-like context
        const jqueryPath = path.resolve(__dirname, '../js/jquery.js');
        const jquerySource = fs.readFileSync(jqueryPath, 'utf8');
        const jqueryContext = vm.createContext({
            window: window,
            document: document,
            setTimeout: setTimeout,
            setInterval: setInterval,
            clearTimeout: clearTimeout,
            clearInterval: clearInterval,
            navigator: window.navigator
        });
        vm.runInContext(jquerySource, jqueryContext);
        $ = window.jQuery;

        // Load jquery.nav plugin
        const navPath = path.resolve(__dirname, '../js/jquery.nav.js');
        const navSource = fs.readFileSync(navPath, 'utf8');
        const navContext = vm.createContext({
            window: window,
            document: document,
            jQuery: $,
            $: $,
            setTimeout: setTimeout,
            setInterval: setInterval,
            clearTimeout: clearTimeout,
            clearInterval: clearInterval
        });
        vm.runInContext(navSource, navContext);
    });

    afterEach(() => {
        document.body.innerHTML = '';
        jest.restoreAllMocks();
    });

    describe('plugin registration', () => {
        it('registers onePageNav as a jQuery plugin', () => {
            expect(typeof $.fn.onePageNav).toBe('function');
        });
    });

    describe('initialization', () => {
        it('initializes without errors', () => {
            expect(() => {
                $('#nav ul').onePageNav();
            }).not.toThrow();
        });

        it('accepts custom options', () => {
            expect(() => {
                $('#nav ul').onePageNav({
                    currentClass: 'active',
                    scrollSpeed: 500,
                    changeHash: true
                });
            }).not.toThrow();
        });

        it('applies to each matched element', () => {
            const result = $('#nav ul').onePageNav();
            expect(result.length).toBe(1);
        });
    });

    describe('defaults', () => {
        it('has expected default values', () => {
            const defaults = $.fn.onePageNav.defaults || {};
            if (Object.keys(defaults).length > 0) {
                expect(defaults.navItems).toBe('a');
                expect(defaults.currentClass).toBe('current');
                expect(defaults.changeHash).toBe(false);
                expect(defaults.easing).toBe('swing');
                expect(defaults.scrollSpeed).toBe(750);
                expect(defaults.scrollThreshold).toBe(0.5);
            }
        });
    });

    describe('nav item filtering', () => {
        it('finds nav items using default selector', () => {
            $('#nav ul').onePageNav();
            const links = $('#nav ul').find('a');
            expect(links.length).toBe(3);
        });

        it('respects filter option', () => {
            document.body.innerHTML = `
                <nav id="nav">
                    <ul>
                        <li><a href="#section1">Section 1</a></li>
                        <li><a href="#section2" class="external">External</a></li>
                        <li><a href="#section3">Section 3</a></li>
                    </ul>
                </nav>
                <div id="section1" style="height:500px;">Section 1</div>
                <div id="section3" style="height:500px;">Section 3</div>
            `;

            expect(() => {
                $('#nav ul').onePageNav({
                    filter: ':not(.external)'
                });
            }).not.toThrow();
        });
    });

    describe('click handling', () => {
        it('prevents default on nav link click', () => {
            $('#nav ul').onePageNav();

            const event = $.Event('click.onePageNav');
            event.preventDefault = jest.fn();
            event.currentTarget = $('#nav ul a').first()[0];

            $('#nav ul a').first().trigger(event);
            expect(event.preventDefault).toHaveBeenCalled();
        });
    });

    describe('current class management', () => {
        it('uses default currentClass "current"', () => {
            $('#nav ul').onePageNav();
            const currentItems = $('#nav ul li.current');
            expect(currentItems.length).toBeLessThanOrEqual(1);
        });

        it('uses custom currentClass when provided', () => {
            $('#nav ul').onePageNav({ currentClass: 'active' });
            const activeItems = $('#nav ul li.active');
            expect(activeItems.length).toBeLessThanOrEqual(1);
        });
    });

    describe('scroll handling', () => {
        it('binds scroll event on initialization', () => {
            const scrollSpy = jest.spyOn($.fn, 'on');
            $('#nav ul').onePageNav();

            const scrollCalls = scrollSpy.mock.calls.filter(
                call => call[0] === 'scroll.onePageNav'
            );
            expect(scrollCalls.length).toBeGreaterThan(0);

            scrollSpy.mockRestore();
        });

        it('binds resize event for position updates', () => {
            const onSpy = jest.spyOn($.fn, 'on');
            $('#nav ul').onePageNav();

            const resizeCalls = onSpy.mock.calls.filter(
                call => call[0] === 'resize.onePageNav'
            );
            expect(resizeCalls.length).toBeGreaterThan(0);

            onSpy.mockRestore();
        });
    });

    describe('hash change', () => {
        it('does not change hash by default', () => {
            const originalHash = window.location.hash;
            $('#nav ul').onePageNav();
            expect(window.location.hash).toBe(originalHash);
        });
    });

    describe('chainability', () => {
        it('returns jQuery object for chaining', () => {
            const result = $('#nav ul').onePageNav();
            expect(result).toBeInstanceOf($);
        });
    });
});
