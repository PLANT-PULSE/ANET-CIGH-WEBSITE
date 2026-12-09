/* Hero and gallery carousels */
(function () {
  "use strict";
  if (!window.ANET) return;
  var $ = ANET$.$;
  var $$ = ANET$.$$;

  function initHero() {
    var root = $("#heroCarousel");
    if (!root) return;
    var slides = ANET.images.carousel;
    root.innerHTML = slides.map(function (img, i) {
      return '<div class="hero-slide' + (i === 0 ? " active" : "") + '"><img src="' + img.src + '" alt="' + img.alt + '"></div>';
    }).join("") +
      '<div class="hero-veil"></div><div class="orbit-ring"></div>' +
      '<div class="wrap hero-copy">' + root.getAttribute("data-copy") + "</div>" +
      '<div class="wrap hero-dots">' + slides.map(function (_, i) {
        return '<button type="button" data-i="' + i + '"' + (i === 0 ? ' class="on"' : "") + ' aria-label="Slide ' + (i + 1) + '"></button>';
      }).join("") + "</div>";

    var i = 0;
    function go(n) {
      i = (n + slides.length) % slides.length;
      $$(".hero-slide", root).forEach(function (s, k) { s.classList.toggle("active", k === i); });
      $$(".hero-dots button", root).forEach(function (b, k) { b.classList.toggle("on", k === i); });
    }
    $$(".hero-dots button", root).forEach(function (b) {
      b.onclick = function () { go(+b.getAttribute("data-i")); };
    });
    setInterval(function () { if (!document.hidden) go(i + 1); }, 5600);
    if (window.anetRevealTitles) anetRevealTitles(root);
  }

  function initMainCarousel() {
    var root = $("#photoCarousel");
    if (!root) return;
    var slides = ANET.images.carousel;
    var track = document.createElement("div");
    track.className = "carousel-track";
    track.innerHTML = slides.map(function (img) {
      return "<figure><img src=\"" + img.src + "\" alt=\"" + img.alt + "\"><figcaption>" + img.title + "</figcaption></figure>";
    }).join("");
    var nav = document.createElement("div");
    nav.className = "carousel-nav";
    nav.innerHTML = '<button class="carousel-btn" type="button" data-dir="-1" aria-label="Previous">&#8592;</button>' +
      '<div class="thumb-row"></div>' +
      '<button class="carousel-btn" type="button" data-dir="1" aria-label="Next">&#8594;</button>';
    var thumbs = nav.querySelector(".thumb-row");
    thumbs.innerHTML = slides.map(function (img, i) {
      return '<button type="button" data-i="' + i + '"' + (i === 0 ? ' class="on"' : "") + '><img src="' + img.src + '" alt=""></button>';
    }).join("");
    root.appendChild(track);
    root.appendChild(nav);
    var i = 0;
    function go(n) {
      i = (n + slides.length) % slides.length;
      track.style.transform = "translateX(-" + i * 100 + "%)";
      $$("button", thumbs).forEach(function (b, k) { b.classList.toggle("on", k === i); });
    }
    nav.addEventListener("click", function (e) {
      var dir = e.target.closest("[data-dir]");
      if (dir) go(i + +dir.getAttribute("data-dir"));
      var th = e.target.closest("[data-i]");
      if (th && thumbs.contains(th)) go(+th.getAttribute("data-i"));
    });
    var startX = 0;
    track.addEventListener("touchstart", function (e) { startX = e.changedTouches[0].clientX; }, { passive: true });
    track.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
    });
    setInterval(function () { if (!document.hidden) go(i + 1); }, 6200);
  }

  initHero();
  initMainCarousel();
})();
