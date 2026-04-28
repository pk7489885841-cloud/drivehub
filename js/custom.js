
$(window).scroll(function () {

    if ($(window).scrollTop() > 150) {
        $("header").addClass("fixed-header");
    } else {
        $("header").removeClass("fixed-header");
    }

});


$(".menu-mob").click(function () {
    $("#menu").addClass("show-menu")
});
$(".remove-menu").click(function () {
    $("#menu").removeClass("show-menu")
});


$('.blog-slider').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    infinite: true,
    responsive: [{
        breakpoint: 992,
        settings: {
            slidesToShow: 2
        }
    }, {
        breakpoint: 576,
        settings: {
            slidesToShow: 1
        }
    }]
});


$(".thumb").click(function () {
    var index = $(this).index();
    $(".main-image img").removeClass("car-show")
        .eq(index).addClass("car-show");
    $(".thumb").removeClass("thunb-active");
    $(this).addClass("thunb-active");
});



