// Portfolio custom JavaScript
// Extracted functions for testability

/**
 * Determines the current scroll-based visibility state for the sticky navigation.
 * Returns an object with opacity and top values.
 */
function getNavState(scrollTop) {
    if (scrollTop > 40) {
        return { opacity: '1', top: '0' };
    } else {
        return { opacity: '0', top: '-75' };
    }
}

/**
 * Applies nav state to the sticky navigation element.
 * Uses jQuery animate for smooth transition.
 */
function mainNav($) {
    var top = (document.documentElement && document.documentElement.scrollTop) || document.body.scrollTop;
    var state = getNavState(top);
    $('.sticky-navigation').stop().animate(state);
}

/**
 * Determines if an isotope filter item is already selected.
 * Returns true if it has the 'selected' class.
 */
function isFilterSelected($element) {
    return $element.hasClass('selected');
}

/**
 * Updates filter selection: removes 'selected' from siblings, adds to current.
 */
function updateFilterSelection($clickedElement) {
    var filterWrapper = $clickedElement.closest('.filter-wrapper');
    filterWrapper.find('.selected').removeClass('selected');
    $clickedElement.addClass('selected');
}

/**
 * Initializes the isotope grid layout.
 */
function initIsotope($, $container) {
    $container.isotope({
        layoutMode: 'fitRows',
        itemSelector: '.iso-box'
    });
}

/**
 * Handles filter button click - applies isotope filter and updates selection.
 * Returns false if already selected (no action needed).
 */
function handleFilterClick($, $element, $container) {
    var filterValue = $element.attr('data-filter');

    $container.isotope({
        filter: filterValue,
        animationOptions: {
            duration: 750,
            easing: 'linear',
            queue: false,
        }
    });

    if (isFilterSelected($element)) {
        return false;
    }

    updateFilterSelection($element);
    return true;
}

// ISOTOPE FILTER - DOM-ready initialization
if (typeof jQuery !== 'undefined') {
    jQuery(document).ready(function($) {

        if ($('.iso-box-wrapper').length > 0) {

            var $container = $('.iso-box-wrapper'),
                $imgs = $('.iso-box img');

            $container.imagesLoaded(function() {

                initIsotope($, $container);

                $imgs.load(function() {
                    $container.isotope('reLayout');
                });

            });

            // filter items on button click
            $('.filter-wrapper li a').click(function() {
                var $this = $(this);
                var result = handleFilterClick($, $this, $container);
                return result === false ? false : false;
            });

        }

    });

    // MAIN NAVIGATION
    $('.main-navigation').onePageNav({
        scrollThreshold: 0.2,
        scrollOffset: 75,
        filter: ':not(.external)',
        changeHash: true
    });

    /* NAVIGATION VISIBLE ON SCROLL */
    mainNav(jQuery);
    jQuery(window).scroll(function() {
        mainNav(jQuery);
    });

    // HIDE MOBILE MENU AFTER CLICKING ON A LINK
    jQuery('.navbar-collapse a').click(function() {
        jQuery(".navbar-collapse").collapse('hide');
    });
}

// Export for testing (CommonJS)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getNavState: getNavState,
        mainNav: mainNav,
        isFilterSelected: isFilterSelected,
        updateFilterSelection: updateFilterSelection,
        initIsotope: initIsotope,
        handleFilterClick: handleFilterClick
    };
}
