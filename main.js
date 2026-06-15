document.addEventListener("DOMContentLoaded", () => {
  const swiperEl = document.querySelector(".products__swiper");
  const viewportEl = document.querySelector(".products__viewport");
  const wrapper = swiperEl.querySelector(".swiper-wrapper");

  Array.from(wrapper.children).forEach((slide) => {
    wrapper.appendChild(slide.cloneNode(true));
  });

  const SLIDE_WIDTH = 315;
  const SIDE_SCALE = 0.85;
  const GAP = 20;

  function getStretch() {
    const viewportWidth = viewportEl ? viewportEl.clientWidth : 1182.5;
    const sideWidth = SLIDE_WIDTH * SIDE_SCALE;
    const totalWidth = SLIDE_WIDTH + sideWidth * 3;

    const stretch = Math.round((viewportWidth - totalWidth) / 4);

    if (window.innerWidth <= 1079) {
      return stretch * 0.3;
    }

    return stretch;
  }

  const swiper = new Swiper(".products__swiper", {
    effect: "coverflow",
    centeredSlides: true,
    slidesPerView: "auto",
    spaceBetween: 5,
    loop: true,
    loopedSlides: 5,
    loopAdditionalSlides: 5,
    speed: 500,
    initialSlide: 2,
    grabCursor: true,
    coverflowEffect: {
      rotate: 0,
      stretch: getStretch(),
      depth: 0,
      scale: SIDE_SCALE,
      modifier: 1,
      slideShadows: false,
    },
    navigation: {
      nextEl: ".products__arrow--next",
      prevEl: ".products__arrow--prev",
    },
  });

  const updateStretch = () => {
    swiper.params.coverflowEffect.stretch = getStretch();
    swiper.update();
  };

  window.addEventListener("resize", updateStretch);
  requestAnimationFrame(updateStretch);

  swiperEl.addEventListener("click", (event) => {
    const button = event.target.closest(".product-card__wishlist");
    if (!button) return;

    const img = button.querySelector("img");
    const isActive = button.classList.toggle("product-card__wishlist--active");

    if (img) {
      img.src = isActive ? "images/like-active.svg" : "images/like.svg";
    }

    button.setAttribute(
      "aria-label",
      isActive ? "Remove from wishlist" : "Add to wishlist",
    );
  });
});
