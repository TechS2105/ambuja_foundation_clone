const trustedPartnersLogoSwiper = new Swiper(".trusted-partners-logo-swiper-section", {

    slidesPerView: 5,
    freeMode: true,
    spaceBetween: 20,
    loop: true,
    speed: 500,
    autoplay: {

        delay: 2500,
        pauseOnMouseEnter: true

    },
    pagination: {

        el: '#swiper-pagination',
        clickable: true,

    }

})