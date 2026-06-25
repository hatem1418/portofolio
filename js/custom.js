// ISOTOPE FILTER

jQuery(document).ready(function($){

	if ( $('.iso-box-wrapper').length > 0 ) {

	    var $container 	= $('.iso-box-wrapper'),
	    	$imgs 		= $('.iso-box img');

	    if (typeof $.fn.imagesLoaded !== 'function') {
	    	console.error('imagesLoaded plugin is not loaded. Portfolio layout may not render correctly.');
	    	return;
	    }

	    if (typeof $.fn.isotope !== 'function') {
	    	console.error('Isotope plugin is not loaded. Portfolio filtering will not work.');
	    	return;
	    }

	    $container.imagesLoaded(function () {

	    	$container.isotope({
				layoutMode: 'fitRows',
				itemSelector: '.iso-box'
	    	});

	    	$imgs.on('load', function(){
	    		$container.isotope('reLayout');
	    	}).on('error', function(){
	    		console.warn('Failed to load image:', this.src);
	    		$(this).closest('.iso-box').addClass('img-load-error');
	    		$container.isotope('reLayout');
	    	});

	    });

	    //filter items on button click

	    $('.filter-wrapper li a').click(function(){

	        var $this = $(this), filterValue = $this.attr('data-filter');

			$container.isotope({
				filter: filterValue,
				animationOptions: {
				    duration: 750,
				    easing: 'linear',
				    queue: false,
				}
			});

			// don't proceed if already selected

			if ( $this.hasClass('selected') ) {
				return false;
			}

			var filter_wrapper = $this.closest('.filter-wrapper');
			filter_wrapper.find('.selected').removeClass('selected');
			$this.addClass('selected');

	      return false;
	    });

	}

	// MAIN NAVIGATION

	if (typeof $.fn.onePageNav !== 'function') {
		console.error('onePageNav plugin is not loaded. Navigation highlighting will not work.');
	} else {
		$('.main-navigation').onePageNav({
			scrollThreshold: 0.2,
			scrollOffset: 75,
			filter: ':not(.external)',
			changeHash: true
		});
	}

	/* NAVIGATION VISIBLE ON SCROLL */
	mainNav();
	$(window).scroll(function () {
		mainNav();
	});

	function mainNav() {
		var top = (document.documentElement && document.documentElement.scrollTop) || document.body.scrollTop;
		if (top > 40) $('.sticky-navigation').stop().animate({
			"opacity": '1',
			"top": '0'
		});
		else $('.sticky-navigation').stop().animate({
			"opacity": '0',
			"top": '-75'
		});
	}

	// HIDE MOBILE MENU AFTER CLICKING ON A LINK

	$('.navbar-collapse a').click(function(){
		$(".navbar-collapse").collapse('hide');
	});

	// CONTACT FORM HANDLING

	$('form[action="#"]').on('submit', function(e) {
		e.preventDefault();

		var $form = $(this);
		var name = $form.find('input[placeholder="Your Name"]').val().trim();
		var email = $form.find('input[placeholder="Your Email"]').val().trim();
		var subject = $form.find('input[placeholder="Your Subject"]').val().trim();
		var message = $form.find('textarea[placeholder="Your Message"]').val().trim();

		// Remove previous feedback
		$form.find('.form-feedback').remove();

		// Validate required fields
		var errors = [];
		if (!name) errors.push('Name is required.');
		if (!email) errors.push('Email is required.');
		else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address.');
		if (!subject) errors.push('Subject is required.');
		if (!message) errors.push('Message is required.');

		if (errors.length > 0) {
			var $feedback = $('<div class="form-feedback col-md-12 col-sm-12" style="color: #d9534f; margin-top: 10px;"></div>');
			$feedback.html('<p><strong>Please fix the following:</strong></p><ul>' +
				errors.map(function(err) { return '<li>' + err + '</li>'; }).join('') +
				'</ul>');
			$form.find('.col-md-offset-2').before($feedback);
			return;
		}

		// Provide feedback that form has no backend configured
		var $feedback = $('<div class="form-feedback col-md-12 col-sm-12" style="color: #5bc0de; margin-top: 10px;"></div>');
		$feedback.html('<p>Thank you for your message! Contact form submission is not yet configured. ' +
			'Please reach out directly via email at <a href="mailto:eng.raeef.alkhadour@gmail.com">eng.raeef.alkhadour@gmail.com</a>.</p>');
		$form.find('.col-md-offset-2').before($feedback);
	});

});
