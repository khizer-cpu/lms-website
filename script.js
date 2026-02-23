$(document).ready(function() {
    // 1. Smooth Scroll to Sections
    $('.nav-links a').on('click', function(e) {
        e.preventDefault();
        var target = $(this).attr('href');
        $('html, body').animate({
            scrollTop: $(target).offset().top - 80
        }, 800);
    });

    // 2. ScrollSpy (Active Nav & Breadcrumb Label)
    $(window).on('scroll', function() {
        var scrollPos = $(window).scrollTop();
        
        $('section').each(function() {
            var top = $(this).offset().top - 120;
            var bottom = top + $(this).outerHeight();

            if (scrollPos >= top && scrollPos <= bottom) {
                var sectionId = $(this).attr('id');
                // Set active link
                $('.nav-links a').removeClass('active');
                $('.nav-links a[href="#' + sectionId + '"]').addClass('active');
                // Set breadcrumb text
                $('#active-crumb').text(sectionId.replace(/-/g, ' '));
            }
        });
    });
});