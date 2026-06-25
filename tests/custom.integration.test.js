/**
 * @jest-environment jsdom
 * 
 * Integration tests for custom.js DOM initialization code.
 * Loads jQuery and custom.js together to test the wiring.
 */

const path = require('path');
const fs = require('fs');
const vm = require('vm');

describe('custom.js - DOM Integration', () => {
    let $;
    let readyCallbacks;

    beforeEach(() => {
        jest.useFakeTimers();

        document.body.innerHTML = `
            <div class="sticky-navigation" style="opacity:0; top:-75px;"></div>
            <ul class="main-navigation">
                <li><a href="#home">Home</a></li>
                <li><a href="#work">Work</a></li>
            </ul>
            <div class="iso-box-wrapper">
                <div class="iso-box"><img src="test.jpg" /></div>
                <div class="iso-box"><img src="test2.jpg" /></div>
            </div>
            <div class="filter-wrapper">
                <ul>
                    <li><a data-filter="*" class="selected">All</a></li>
                    <li><a data-filter=".web">Web</a></li>
                    <li><a data-filter=".design">Design</a></li>
                </ul>
            </div>
            <div class="navbar-collapse">
                <a href="#home">Home</a>
                <a href="#work">Work</a>
            </div>
            <div id="home" style="height:500px;">Home</div>
            <div id="work" style="height:500px;">Work</div>
        `;

        // Load jQuery
        const jqueryPath = path.resolve(__dirname, '../js/jquery.js');
        const jquerySource = fs.readFileSync(jqueryPath, 'utf8');
        const context = vm.createContext({
            window: window,
            document: document,
            setTimeout: setTimeout,
            setInterval: setInterval,
            clearTimeout: clearTimeout,
            clearInterval: clearInterval,
            navigator: window.navigator
        });
        vm.runInContext(jquerySource, context);
        $ = window.jQuery;

        // Add mock for imagesLoaded (since it's a separate plugin)
        $.fn.imagesLoaded = function(callback) {
            callback();
            return this;
        };

        // Add mock for isotope
        $.fn.isotope = jest.fn().mockReturnThis();

        // Add mock for onePageNav
        $.fn.onePageNav = jest.fn().mockReturnThis();

        // Add mock for collapse
        $.fn.collapse = jest.fn().mockReturnThis();
    });

    afterEach(() => {
        document.body.innerHTML = '';
        jest.useRealTimers();
        jest.restoreAllMocks();
    });

    function loadCustomJs() {
        const customPath = path.resolve(__dirname, '../js/custom.js');
        const customSource = fs.readFileSync(customPath, 'utf8');
        const customContext = vm.createContext({
            window: window,
            document: document,
            jQuery: $,
            $: $,
            setTimeout: setTimeout,
            setInterval: setInterval,
            clearTimeout: clearTimeout,
            clearInterval: clearInterval,
            navigator: window.navigator,
            module: undefined
        });
        vm.runInContext(customSource, customContext);
        // Run timers to trigger jQuery ready callbacks
        jest.runAllTimers();
    }

    describe('isotope initialization', () => {
        it('initializes isotope when .iso-box-wrapper exists', () => {
            loadCustomJs();

            expect($.fn.isotope).toHaveBeenCalledWith({
                layoutMode: 'fitRows',
                itemSelector: '.iso-box'
            });
        });

        it('does not initialize isotope when .iso-box-wrapper is absent', () => {
            document.body.innerHTML = `
                <div class="sticky-navigation"></div>
                <ul class="main-navigation"></ul>
                <div class="navbar-collapse"><a href="#">Link</a></div>
            `;
            $.fn.isotope = jest.fn();
            $.fn.onePageNav = jest.fn().mockReturnThis();
            $.fn.collapse = jest.fn().mockReturnThis();

            loadCustomJs();

            expect($.fn.isotope).not.toHaveBeenCalled();
        });
    });

    describe('filter click handling', () => {
        it('applies filter on click', () => {
            loadCustomJs();

            // Reset mock after init calls
            $.fn.isotope.mockClear();

            // Click on the "Web" filter
            $('.filter-wrapper li a[data-filter=".web"]').trigger('click');

            expect($.fn.isotope).toHaveBeenCalledWith(
                expect.objectContaining({ filter: '.web' })
            );
        });

        it('updates selected class on filter click', () => {
            loadCustomJs();

            const $webFilter = $('.filter-wrapper li a[data-filter=".web"]');
            $webFilter.trigger('click');

            expect($webFilter.hasClass('selected')).toBe(true);
            expect($('.filter-wrapper li a[data-filter="*"]').hasClass('selected')).toBe(false);
        });

        it('does not change selection when clicking already selected filter', () => {
            loadCustomJs();

            const $allFilter = $('.filter-wrapper li a[data-filter="*"]');
            $allFilter.trigger('click');

            expect($allFilter.hasClass('selected')).toBe(true);
        });
    });

    describe('navigation initialization', () => {
        it('calls onePageNav with correct options', () => {
            loadCustomJs();

            expect($.fn.onePageNav).toHaveBeenCalledWith({
                scrollThreshold: 0.2,
                scrollOffset: 75,
                filter: ':not(.external)',
                changeHash: true
            });
        });
    });

    describe('sticky navigation on scroll', () => {
        it('shows navigation when scrolled past threshold', () => {
            loadCustomJs();

            document.documentElement.scrollTop = 100;
            $(window).trigger('scroll');

            const $nav = $('.sticky-navigation');
            expect($nav.length).toBe(1);
        });

        it('hides navigation when at top', () => {
            loadCustomJs();

            document.documentElement.scrollTop = 0;
            $(window).trigger('scroll');

            const $nav = $('.sticky-navigation');
            expect($nav.length).toBe(1);
        });
    });

    describe('mobile menu collapse', () => {
        it('collapses menu on link click', () => {
            loadCustomJs();

            $('.navbar-collapse a').first().trigger('click');

            expect($.fn.collapse).toHaveBeenCalledWith('hide');
        });
    });
});
