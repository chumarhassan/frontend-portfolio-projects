// FriendsCleaningUp - Main JavaScript
// jQuery required for all functionality

(function($) {
    'use strict';

    // ===========================
    // ENHANCED PRELOADER
    // ===========================
    $(window).on('load', function() {
        setTimeout(function() {
            $('.preloader').addClass('fade-out');
        }, 1800); // Slightly longer to show the beautiful animation
    });

    // ===========================
    // NAVBAR SCROLL EFFECT
    // ===========================
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }

        // Scroll progress bar
        var scrollTop = $(window).scrollTop();
        var docHeight = $(document).height();
        var winHeight = $(window).height();
        var scrollPercent = (scrollTop) / (docHeight - winHeight);
        var scrollPercentRounded = Math.round(scrollPercent * 100);
        $('.scroll-progress').css('width', scrollPercentRounded + '%');

        // Back to top button
        if ($(window).scrollTop() > 300) {
            $('.back-to-top').addClass('show');
        } else {
            $('.back-to-top').removeClass('show');
        }
    });

    // ===========================
    // MOBILE MENU TOGGLE
    // ===========================
    $('.mobile-menu-toggle').on('click', function() {
        $(this).toggleClass('active');
        $('.navbar-menu').toggleClass('active');
        $('body').toggleClass('menu-open');
    });

    // Close menu when clicking nav link
    $('.nav-link').on('click', function() {
        $('.mobile-menu-toggle').removeClass('active');
        $('.navbar-menu').removeClass('active');
        $('body').removeClass('menu-open');
    });

    // Close menu when clicking outside
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.navbar-menu, .mobile-menu-toggle').length) {
            $('.mobile-menu-toggle').removeClass('active');
            $('.navbar-menu').removeClass('active');
            $('body').removeClass('menu-open');
        }
    });

    // ===========================
    // ACTIVE NAVIGATION LINK
    // ===========================
    var currentPage = window.location.pathname.split('/').pop();
    if (currentPage === '' || currentPage === 'index.html') {
        $('.nav-link[href="index.html"]').addClass('active');
    } else {
        $('.nav-link[href="' + currentPage + '"]').addClass('active');
    }

    // ===========================
    // SMOOTH SCROLL
    // ===========================
    $('a[href^="#"]').on('click', function(e) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            e.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000);
        }
    });

    // ===========================
    // BACK TO TOP
    // ===========================
    $('.back-to-top').on('click', function() {
        $('html, body').animate({scrollTop: 0}, 800);
        return false;
    });

    // ===========================
    // COUNTER ANIMATION
    // ===========================
    function countUp(element) {
        var $this = $(element);
        var countTo = $this.attr('data-count');
        
        $({countNum: 0}).animate({
            countNum: countTo
        }, {
            duration: 2000,
            easing: 'swing',
            step: function() {
                $this.text(Math.floor(this.countNum));
            },
            complete: function() {
                $this.text(this.countNum);
            }
        });
    }

    // Trigger counter when in viewport
    $(window).on('scroll', function() {
        $('.stat-number').each(function() {
            var $this = $(this);
            if (!$this.hasClass('counted')) {
                var elementTop = $this.offset().top;
                var elementBottom = elementTop + $this.outerHeight();
                var viewportTop = $(window).scrollTop();
                var viewportBottom = viewportTop + $(window).height();

                if (elementBottom > viewportTop && elementTop < viewportBottom) {
                    $this.addClass('counted');
                    countUp(this);
                }
            }
        });
    });

    function animateOnScroll() {
        $('.glass-card, .service-card, .portfolio-item, .feature-item').each(function() {
            var elementTop = $(this).offset().top;
            var elementBottom = elementTop + $(this).outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).css({
                    'opacity': '1',
                    'transform': 'translateY(0)'
                });
            }
        });
    }

    // Initial setup for animation elements
    $('.glass-card, .service-card, .portfolio-item, .feature-item').css({
        'opacity': '0',
        'transform': 'translateY(30px)',
        'transition': 'all 0.6s ease'
    });

    $(window).on('scroll', animateOnScroll);
    animateOnScroll(); // Run on page load

    // ===========================
    // PORTFOLIO FILTER (if needed)
    // ===========================
    $('.portfolio-filter button').on('click', function() {
        var filterValue = $(this).attr('data-filter');
        
        $('.portfolio-filter button').removeClass('active');
        $(this).addClass('active');

        if (filterValue === '*') {
            $('.portfolio-item').fadeIn();
        } else {
            $('.portfolio-item').fadeOut();
            $(filterValue).fadeIn();
        }
    });

    // ===========================
    // TESTIMONIAL SLIDER (Simple)
    // ===========================
    var testimonialIndex = 0;
    
    function showTestimonial(n) {
        var testimonials = $('.testimonial-item');
        
        if (n >= testimonials.length) {
            testimonialIndex = 0;
        }
        if (n < 0) {
            testimonialIndex = testimonials.length - 1;
        }
        
        testimonials.hide();
        $(testimonials[testimonialIndex]).fadeIn();
    }

    $('.testimonial-next').on('click', function() {
        testimonialIndex++;
        showTestimonial(testimonialIndex);
    });

    $('.testimonial-prev').on('click', function() {
        testimonialIndex--;
        showTestimonial(testimonialIndex);
    });

    // Auto-advance testimonials
    setInterval(function() {
        testimonialIndex++;
        showTestimonial(testimonialIndex);
    }, 5000);

    // ===========================
    // WHATSAPP BUTTON
    // ===========================
    $('.whatsapp-float').on('click', function() {
        var phoneNumber = '31612345678'; // Replace with actual number
        var message = 'Hello! I would like to inquire about your cleaning services.';
        var url = 'https://wa.me/' + phoneNumber + '?text=' + encodeURIComponent(message);
        window.open(url, '_blank');
    });

    // ===========================
    // LAZY LOADING IMAGES
    // ===========================
    if ('IntersectionObserver' in window) {
        var imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var image = entry.target;
                    image.src = image.dataset.src;
                    image.classList.remove('lazy');
                    imageObserver.unobserve(image);
                }
            });
        });

        document.querySelectorAll('img.lazy').forEach(function(img) {
            imageObserver.observe(img);
        });
    }

})(jQuery);
