/* Shared chrome, scroll animations, forms — used on every page */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  window.ANET$ = { $: $, $$: $$ };

  var page = document.body.getAttribute("data-page") || "";
  var links = [
    ["index.html", "Home", "home"],
    ["about.html", "About Us", "about"],
    ["leadership.html", "Leadership", "leadership"],
    ["programmes.html", "Programmes", "programmes"],
    ["tvet.html", "TVET & Skills", "tvet"],
    ["membership.html", "Membership", "membership"],
    ["news.html", "News", "news"],
    ["events.html", "Events", "events"],
    ["gallery.html", "Gallery", "gallery"],
    ["partnerships.html", "Partnerships", "partnerships"],
    ["contact.html", "Contact", "contact"]
  ];

  function header() {
    var items = links.map(function (l) {
      var on = page === l[2] ? " on" : "";
      return '<a href="' + l[0] + '" class="' + on.trim() + '">' + l[1] + "</a>";
    }).join("");
    return (
      '<header class="nav" id="nav">' +
        '<div class="wrap nav-inner">' +
          '<a class="logo" href="index.html"><i class="logo-mark">A</i>ANET<span>-</span>CIGH</a>' +
          '<button class="burger" aria-label="Menu" aria-expanded="false">&#9776;</button>' +
          '<nav class="menu" id="menu" aria-label="Main">' + items +
            '<a class="btn sm" href="membership.html">Become a Member</a>' +
          "</nav>" +
        "</div>" +
      "</header>"
    );
  }

  function footer() {
    return (
      '<footer>' +
        '<div class="wrap">' +
          '<div class="grid">' +
            '<div><a class="logo" href="index.html"><i class="logo-mark">A</i>ANET<span>-</span>CIGH</a>' +
              '<p style="margin-top:12px">Connecting Alumni. Empowering Skills. Creating Opportunities.</p>' +
              '<p class="muted">' + (window.ANET ? ANET.event : "") + "</p></div>" +
            '<div><h4>Explore</h4><a href="about.html">About Us</a><a href="leadership.html">Leadership</a>' +
              '<a href="news.html">News</a><a href="events.html">Events</a><a href="resources.html">Resources</a></div>' +
            '<div><h4>Programmes</h4><a href="tvet.html">TVET &amp; Skills</a><a href="programmes.html">All programmes</a>' +
              '<a href="impact.html">Impact</a><a href="gallery.html">Gallery</a></div>' +
            '<div><h4>Connect</h4><a href="contact.html">Send a message</a><a href="partnerships.html">Partner with us</a>' +
              '<a href="admin.html">Admin</a></div>' +
          "</div>" +
          '<p class="footer-copy">&copy; ' + new Date().getFullYear() + " ANET-CIGH. Privacy Policy and Terms of Use to be added once approved.</p>" +
        "</div>" +
      "</footer>"
    );
  }

  var mountH = $("#site-header");
  var mountF = $("#site-footer");
  if (mountH) mountH.outerHTML = header();
  if (mountF) mountF.outerHTML = footer();

  var burger = $(".burger");
  var menu = $("#menu");
  if (burger && menu) {
    burger.onclick = function () {
      var o = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", o);
    };
    $$("#menu a").forEach(function (a) {
      a.onclick = function () { menu.classList.remove("open"); };
    });
  }

  var bar = $("#progress");
  var topBtn = $("#backTop");
  var nav = $("#nav");
  window.addEventListener("scroll", function () {
    var h = document.documentElement;
    var y = window.scrollY;
    if (bar) bar.style.width = (y / (h.scrollHeight - innerHeight || 1) * 100) + "%";
    if (topBtn) topBtn.classList.toggle("show", y > 520);
    if (nav) nav.classList.toggle("compact", y > 40);
  }, { passive: true });
  if (topBtn) topBtn.onclick = function () { window.scrollTo({ top: 0, behavior: "smooth" }); };

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
      var c = e.target.querySelector("[data-count]");
      if (c) countUp(c);
    });
  }, { threshold: 0.12 });
  $$("[data-a]").forEach(function (el) { io.observe(el); });

  function countUp(c) {
    var n = +c.getAttribute("data-count");
    if (!n) { c.textContent = "0"; return; }
    var i = 0;
    var t = setInterval(function () {
      i += Math.ceil(n / 40);
      if (i >= n) { i = n; clearInterval(t); }
      c.textContent = i;
    }, 28);
  }

  $$("[data-tilt]").forEach(function (el) {
    el.onmousemove = function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = "perspective(800px) rotateY(" + (x * 8) + "deg) rotateX(" + (-y * 8) + "deg) translateY(-4px)";
    };
    el.onmouseleave = function () { el.style.transform = ""; };
  });

  $$(".acc").forEach(function (a) {
    $$("button", a).forEach(function (b) {
      b.onclick = function () {
        var p = b.nextElementSibling;
        var o = p.classList.toggle("open");
        b.setAttribute("aria-expanded", o);
      };
    });
  });

  window.anetRevealTitles = function (root) {
    $$( "[data-rt]", root || document).forEach(function (h) {
      if (h.getAttribute("data-split") === "1") return;
      h.setAttribute("data-split", "1");
      var words = h.textContent.split(" ");
      h.innerHTML = words.map(function (w, i) {
        return '<span style="display:inline-block;animation:letterReveal .7s both;animation-delay:' + (i * 0.06) + 's">' + w + "&nbsp;</span>";
      }).join("");
    });
  };
  anetRevealTitles();

  var slider = $("[data-auto]");
  if (slider) {
    setInterval(function () {
      if (document.hidden) return;
      var m = slider.scrollWidth - slider.clientWidth;
      slider.scrollTo({ left: slider.scrollLeft >= m - 4 ? 0 : slider.scrollLeft + 380, behavior: "smooth" });
    }, 4800);
  }

  window.anetBindForm = function (id, kind) {
    var f = document.getElementById(id);
    if (!f) return;
    f.onsubmit = function (e) {
      e.preventDefault();
      var ok = true;
      var d = {};
      $$("[data-e]", f).forEach(function (x) { x.textContent = ""; });
      Array.prototype.forEach.call(f.elements, function (el) {
        if (!el.name) return;
        var v = el.type === "checkbox" ? el.checked : String(el.value).trim();
        d[el.name] = v;
        var m = "";
        if (el.required && !v) m = "This field is required.";
        else if (el.type === "email" && v && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) m = "Enter a valid email address.";
        else if (el.type === "tel" && v && !/^[+\d][\d\s()-]{6,}$/.test(v)) m = "Enter a valid phone number.";
        else if (el.name === "consent" && !v) m = "Consent is required to submit.";
        if (m) {
          ok = false;
          var t = f.querySelector('[data-e="' + el.name + '"]');
          if (t) t.textContent = m;
        }
      });
      var box = document.getElementById(id + "-m");
      if (!ok) {
        if (box) box.innerHTML = '<div class="err">Fix the highlighted fields and try again.</div>';
        return;
      }
      try {
        var raw = localStorage.getItem("anetcigh.v1");
        var db = raw ? JSON.parse(raw) : { enq: [] };
        if (!db.enq) db.enq = [];
        delete d.consent;
        db.enq.push({ kind: kind, at: new Date().toISOString(), d: d });
        localStorage.setItem("anetcigh.v1", JSON.stringify(db));
      } catch (err) {}
      f.reset();
      if (box) box.innerHTML = '<div class="ok">Thank you. Your ' + kind.toLowerCase() + " has been recorded.</div>";
    };
  };

  window.anetPic = function (src, alt) {
    return '<div class="pic"><img src="' + src + '" alt="' + (alt || "") + '" loading="lazy"></div>';
  };
})();
