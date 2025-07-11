const swiper = new Swiper(".hero-swiper", {
  grabCursor: true,
  effect: "creative",
  centeredSlides: true,
  slidesPerView: "auto",
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  creativeEffect: {
        prev: {
          shadow: true,
          translate: ["-20%", 0, -1],
        },
        next: {
          translate: ["100%", 0, 0],
        },
      },
  pagination: {
    el: ".swiper-pagination",
    type: "progressbar",
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

var aboutSwiper = new Swiper(".mySwiper3", {
  grabCursor: true,
  effect: "creative",
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  creativeEffect: {
    prev: {
      shadow: true,
      translate: [0, 0, -400],
    },
    next: {
      translate: ["100%", 0, 0],
    },
  },
});

const testimonial = new Swiper('.testimonialSwiper', {
  grabCursor: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  pagination: {
        el: ".swiper-pagination",
      },
  loop: true, // Continuous looping
  freeMode: false, // Disable freeMode for smoother snapping
  
  scrollbar: {
    el: ".swiper-scrollbar",
    hide: true,
  },
  breakpoints: {
    640: { slidesPerView: 1 }, // 1 slide for smaller screens
    768: { slidesPerView: 2 }, // 2 slides for medium screens
    1024: { slidesPerView: 3 }, // 3 slides for larger screens
  },
  pagination:{
    el: ".swiper-pagination",
    type: "progressbar",
  }
});

