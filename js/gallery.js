/* Gallery masonry, filters, lightbox */
(function () {
  "use strict";
  if (!window.ANET) return;
  var $ = ANET$.$;
  var $$ = ANET$.$$;
  var all = ANET.images.all;
  var list = all.slice();
  var idx = 0;

  function tile(img, i) {
    var r = ["4/3", "3/4", "1/1", "5/4"][i % 4];
    return '<div class="tile" data-day="' + img.day + '" data-i="' + i + '" tabindex="0" role="button" data-a="zoom" style="--r:' + r + '">' +
      '<div class="pic"><img src="' + img.src + '" alt="' + img.alt + '" loading="lazy"></div>' +
      '<div class="cap">' + img.title + "</div></div>";
  }

  function renderGroup(id, day) {
    var el = document.getElementById(id);
    if (!el) return;
    var items = all.filter(function (g) { return g.day === day; });
    el.innerHTML = items.map(function (img) {
      var i = all.indexOf(img);
      return tile(img, i);
    }).join("");
  }

  function renderAll() {
    renderGroup("gal-day1", "day1");
    renderGroup("gal-day2", "day2");
    bindTiles();
  }

  function bindTiles() {
    $$(".tile").forEach(function (t) {
      var open = function () { lb(+t.getAttribute("data-i")); };
      t.onclick = open;
      t.onkeydown = function (e) { if (e.key === "Enter") open(); };
    });
  }

  function lb(i) {
    idx = i;
    var g = all[idx];
    var box = $("#lb");
    box.innerHTML =
      '<div class="lb" role="dialog" aria-label="Image viewer">' +
        '<img src="' + g.src + '" alt="' + g.alt + '">' +
        "<p>" + g.title + "</p>" +
        '<div><button class="btn sm ghost" id="lp">Previous</button> ' +
        '<button class="btn sm ghost" id="ln">Next</button> ' +
        '<button class="btn sm" id="lx">Close</button></div>' +
      "</div>";
    $("#lp").onclick = function () { lb((idx - 1 + all.length) % all.length); };
    $("#ln").onclick = function () { lb((idx + 1) % all.length); };
    $("#lx").onclick = function () { box.innerHTML = ""; };
    $("#lx").focus();
  }

  document.addEventListener("keydown", function (e) {
    if (!$(".lb")) return;
    if (e.key === "Escape") $("#lb").innerHTML = "";
    if (e.key === "ArrowRight") $("#ln") && $("#ln").click();
    if (e.key === "ArrowLeft") $("#lp") && $("#lp").click();
  });

  var chips = $("#gc");
  if (chips) {
    $$(".chip", chips).forEach(function (c) {
      c.onclick = function () {
        $$(".chip", chips).forEach(function (x) { x.classList.remove("on"); });
        c.classList.add("on");
        var v = c.getAttribute("data-v");
        $$(".day-block").forEach(function (b) {
          if (!v) { b.style.display = ""; return; }
          b.style.display = b.getAttribute("data-day") === v ? "" : "none";
        });
      };
    });
  }

  renderAll();
})();
