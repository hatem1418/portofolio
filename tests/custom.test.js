/**
 * @jest-environment jsdom
 */

const {
    getNavState,
    mainNav,
    isFilterSelected,
    updateFilterSelection,
    initIsotope,
    handleFilterClick
} = require('../js/custom');

describe('custom.js', () => {

    describe('getNavState', () => {
        it('returns visible state when scrollTop > 40', () => {
            const state = getNavState(41);
            expect(state).toEqual({ opacity: '1', top: '0' });
        });

        it('returns visible state when scrollTop is well above threshold', () => {
            const state = getNavState(500);
            expect(state).toEqual({ opacity: '1', top: '0' });
        });

        it('returns hidden state when scrollTop <= 40', () => {
            const state = getNavState(40);
            expect(state).toEqual({ opacity: '0', top: '-75' });
        });

        it('returns hidden state when scrollTop is 0', () => {
            const state = getNavState(0);
            expect(state).toEqual({ opacity: '0', top: '-75' });
        });

        it('returns hidden state for negative scroll values', () => {
            const state = getNavState(-10);
            expect(state).toEqual({ opacity: '0', top: '-75' });
        });

        it('returns visible state at boundary value 41', () => {
            expect(getNavState(41).opacity).toBe('1');
        });

        it('returns hidden state at exact boundary value 40', () => {
            expect(getNavState(40).opacity).toBe('0');
        });
    });

    describe('mainNav', () => {
        let mockAnimate;
        let mockStop;
        let mock$;

        beforeEach(() => {
            mockAnimate = jest.fn();
            mockStop = jest.fn().mockReturnValue({ animate: mockAnimate });
            mock$ = jest.fn().mockReturnValue({ stop: mockStop });

            // Reset scroll position
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
        });

        it('calls animate with hidden state when scrollTop is 0', () => {
            document.documentElement.scrollTop = 0;
            mainNav(mock$);

            expect(mock$).toHaveBeenCalledWith('.sticky-navigation');
            expect(mockStop).toHaveBeenCalled();
            expect(mockAnimate).toHaveBeenCalledWith({ opacity: '0', top: '-75' });
        });

        it('calls animate with visible state when scrollTop > 40', () => {
            document.documentElement.scrollTop = 100;
            mainNav(mock$);

            expect(mockAnimate).toHaveBeenCalledWith({ opacity: '1', top: '0' });
        });

        it('reads from document.body.scrollTop as fallback', () => {
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 50;
            mainNav(mock$);

            expect(mockAnimate).toHaveBeenCalledWith({ opacity: '1', top: '0' });
        });

        it('prefers documentElement.scrollTop over body.scrollTop', () => {
            document.documentElement.scrollTop = 100;
            document.body.scrollTop = 0;
            mainNav(mock$);

            expect(mockAnimate).toHaveBeenCalledWith({ opacity: '1', top: '0' });
        });
    });

    describe('isFilterSelected', () => {
        it('returns true when element has selected class', () => {
            const $element = { hasClass: jest.fn().mockReturnValue(true) };
            expect(isFilterSelected($element)).toBe(true);
            expect($element.hasClass).toHaveBeenCalledWith('selected');
        });

        it('returns false when element does not have selected class', () => {
            const $element = { hasClass: jest.fn().mockReturnValue(false) };
            expect(isFilterSelected($element)).toBe(false);
            expect($element.hasClass).toHaveBeenCalledWith('selected');
        });
    });

    describe('updateFilterSelection', () => {
        it('removes selected from siblings and adds to clicked element', () => {
            const mockRemoveClass = jest.fn();
            const mockFind = jest.fn().mockReturnValue({ removeClass: mockRemoveClass });
            const mockClosest = jest.fn().mockReturnValue({ find: mockFind });
            const mockAddClass = jest.fn();

            const $clickedElement = {
                closest: mockClosest,
                addClass: mockAddClass
            };

            updateFilterSelection($clickedElement);

            expect(mockClosest).toHaveBeenCalledWith('.filter-wrapper');
            expect(mockFind).toHaveBeenCalledWith('.selected');
            expect(mockRemoveClass).toHaveBeenCalledWith('selected');
            expect(mockAddClass).toHaveBeenCalledWith('selected');
        });
    });

    describe('initIsotope', () => {
        it('calls isotope with correct layout options', () => {
            const mockIsotope = jest.fn();
            const $container = { isotope: mockIsotope };
            const mock$ = {};

            initIsotope(mock$, $container);

            expect(mockIsotope).toHaveBeenCalledWith({
                layoutMode: 'fitRows',
                itemSelector: '.iso-box'
            });
        });
    });

    describe('handleFilterClick', () => {
        let mock$;
        let $container;
        let $element;

        beforeEach(() => {
            mock$ = {};
            $container = { isotope: jest.fn() };
        });

        it('applies isotope filter with the data-filter attribute value', () => {
            $element = {
                attr: jest.fn().mockReturnValue('.web'),
                hasClass: jest.fn().mockReturnValue(false),
                closest: jest.fn().mockReturnValue({
                    find: jest.fn().mockReturnValue({ removeClass: jest.fn() })
                }),
                addClass: jest.fn()
            };

            handleFilterClick(mock$, $element, $container);

            expect($element.attr).toHaveBeenCalledWith('data-filter');
            expect($container.isotope).toHaveBeenCalledWith({
                filter: '.web',
                animationOptions: {
                    duration: 750,
                    easing: 'linear',
                    queue: false,
                }
            });
        });

        it('returns false if element is already selected', () => {
            $element = {
                attr: jest.fn().mockReturnValue('*'),
                hasClass: jest.fn().mockReturnValue(true),
                closest: jest.fn(),
                addClass: jest.fn()
            };

            const result = handleFilterClick(mock$, $element, $container);
            expect(result).toBe(false);
        });

        it('returns true and updates selection when element is not selected', () => {
            $element = {
                attr: jest.fn().mockReturnValue('.design'),
                hasClass: jest.fn().mockReturnValue(false),
                closest: jest.fn().mockReturnValue({
                    find: jest.fn().mockReturnValue({ removeClass: jest.fn() })
                }),
                addClass: jest.fn()
            };

            const result = handleFilterClick(mock$, $element, $container);
            expect(result).toBe(true);
            expect($element.addClass).toHaveBeenCalledWith('selected');
        });

        it('does not call updateFilterSelection when already selected', () => {
            $element = {
                attr: jest.fn().mockReturnValue('.photo'),
                hasClass: jest.fn().mockReturnValue(true),
                closest: jest.fn(),
                addClass: jest.fn()
            };

            handleFilterClick(mock$, $element, $container);
            expect($element.closest).not.toHaveBeenCalled();
            expect($element.addClass).not.toHaveBeenCalled();
        });

        it('handles wildcard filter value', () => {
            $element = {
                attr: jest.fn().mockReturnValue('*'),
                hasClass: jest.fn().mockReturnValue(false),
                closest: jest.fn().mockReturnValue({
                    find: jest.fn().mockReturnValue({ removeClass: jest.fn() })
                }),
                addClass: jest.fn()
            };

            handleFilterClick(mock$, $element, $container);

            expect($container.isotope).toHaveBeenCalledWith(
                expect.objectContaining({ filter: '*' })
            );
        });
    });
});
