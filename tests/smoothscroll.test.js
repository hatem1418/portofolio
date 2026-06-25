/**
 * @jest-environment jsdom
 */

const path = require('path');
const fs = require('fs');
const vm = require('vm');

describe('smoothscroll.js', () => {
    let $;

    beforeEach(() => {
        document.body.innerHTML = `
            <a href="#target" class="smoothScroll">Go to target</a>
            <a href="#other" class="smoothScroll">Go to other</a>
            <a href="https://external.com" class="external-link">External</a>
            <div id="target" style="height:500px; margin-top:1000px;">Target</div>
            <div id="other" style="height:500px; margin-top:500px;">Other</div>
        `;

        // Load jQuery in browser-like context (no module system)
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

        // Load smoothscroll in browser-like context
        const smoothPath = path.resolve(__dirname, '../js/smoothscroll.js');
        const smoothSource = fs.readFileSync(smoothPath, 'utf8');
        const smoothContext = vm.createContext({
            window: window,
            document: document,
            jQuery: $,
            $: $,
            alert: jest.fn(),
            location: window.location,
            setTimeout: setTimeout,
            setInterval: setInterval,
            clearTimeout: clearTimeout,
            clearInterval: clearInterval,
            navigator: window.navigator,
            define: undefined
        });
        vm.runInContext(smoothSource, smoothContext);
        $ = window.jQuery;
    });

    afterEach(() => {
        document.body.innerHTML = '';
        jest.restoreAllMocks();
    });

    describe('plugin registration', () => {
        it('registers scrollTo as a jQuery utility', () => {
            expect(typeof $.scrollTo).toBe('function');
        });

        it('registers scrollTo as a jQuery fn method', () => {
            expect(typeof $.fn.scrollTo).toBe('function');
        });

        it('registers localScroll as a jQuery utility', () => {
            expect(typeof $.localScroll).toBe('function');
        });

        it('registers localScroll as a jQuery fn method', () => {
            expect(typeof $.fn.localScroll).toBe('function');
        });
    });

    describe('$.scrollTo', () => {
        it('has default settings', () => {
            expect($.scrollTo.defaults).toBeDefined();
            expect($.scrollTo.defaults.axis).toBe('xy');
            expect($.scrollTo.defaults.duration).toBe(0);
            expect($.scrollTo.defaults.limit).toBe(true);
        });

        it('has a max function', () => {
            expect(typeof $.scrollTo.max).toBe('function');
        });

        it('can calculate max scroll for window', () => {
            const maxScroll = $.scrollTo.max(window, 'y');
            expect(typeof maxScroll).toBe('number');
        });

        it('can calculate max scroll for x axis', () => {
            const maxScroll = $.scrollTo.max(window, 'x');
            expect(typeof maxScroll).toBe('number');
        });
    });

    describe('$.fn.scrollTo', () => {
        it('scrolls to a numeric position', () => {
            const result = $(window).scrollTo(100, 0);
            expect(result).toBeInstanceOf($);
        });

        it('scrolls to max position', () => {
            const result = $(window).scrollTo('max', 0);
            expect(result).toBeInstanceOf($);
        });

        it('accepts options object', () => {
            const result = $(window).scrollTo(0, { duration: 500, axis: 'y' });
            expect(result).toBeInstanceOf($);
        });

        it('returns jQuery object for chaining', () => {
            const result = $(window).scrollTo(0);
            expect(result.scrollTo).toBeDefined();
        });

        it('handles null target gracefully', () => {
            expect(() => {
                $(window).scrollTo(null, 0);
            }).not.toThrow();
        });
    });

    describe('$.localScroll', () => {
        it('has default settings', () => {
            expect($.localScroll.defaults).toBeDefined();
            expect($.localScroll.defaults.duration).toBe(1000);
            expect($.localScroll.defaults.axis).toBe('y');
            expect($.localScroll.defaults.event).toBe('click');
            expect($.localScroll.defaults.stop).toBe(true);
            expect($.localScroll.defaults.target).toBe(window);
            expect($.localScroll.defaults.autoscroll).toBe(true);
        });

        it('can be called as a static method', () => {
            expect(() => {
                $.localScroll({ filter: '.smoothScroll' });
            }).not.toThrow();
        });
    });

    describe('$.fn.localScroll', () => {
        it('initializes on a jQuery collection', () => {
            const result = $('body').localScroll({ filter: '.smoothScroll' });
            expect(result).toBeInstanceOf($);
        });

        it('binds click events to matching links', () => {
            $('body').localScroll({ filter: '.smoothScroll' });
            const links = $('a.smoothScroll');
            expect(links.length).toBe(2);
        });

        it('supports lazy mode', () => {
            expect(() => {
                $('body').localScroll({
                    filter: '.smoothScroll',
                    lazy: true
                });
            }).not.toThrow();
        });

        it('returns jQuery object for chaining', () => {
            const result = $('body').localScroll({ filter: '.smoothScroll' });
            expect(result.find).toBeDefined();
        });
    });

    describe('scrollTo Tween hooks', () => {
        it('registers propHooks for scrollLeft', () => {
            expect($.Tween.propHooks.scrollLeft).toBeDefined();
            expect(typeof $.Tween.propHooks.scrollLeft.get).toBe('function');
            expect(typeof $.Tween.propHooks.scrollLeft.set).toBe('function');
        });

        it('registers propHooks for scrollTop', () => {
            expect($.Tween.propHooks.scrollTop).toBeDefined();
            expect(typeof $.Tween.propHooks.scrollTop.get).toBe('function');
            expect(typeof $.Tween.propHooks.scrollTop.set).toBe('function');
        });
    });
});
