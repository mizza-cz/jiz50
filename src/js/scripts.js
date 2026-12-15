//=include ../../node_modules/vanilla-lazyload/dist/lazyload.js
//=include ../../node_modules/smooth-scroll/dist/smooth-scroll.polyfills.min.js
//=include ../../node_modules/swiper/swiper.js
//=include ../../node_modules/swiper/swiper-bundle.min.js
//=include ../../node_modules/select2/dist/js/select2.min.js
document.addEventListener("DOMContentLoaded", function() {
  window.J50init = initContent;
  window.J50init(document);

//=include ../components/**/*.js
//=include custom/*.js
});
