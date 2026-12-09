/* In-browser admin prototype (content stored in localStorage) */
(function () {
  "use strict";
  if (!document.body || document.body.getAttribute("data-page") !== "admin") return;
  var $ = ANET$.$;
  var $$ = ANET$.$$;
  var K = "anetcigh.v1";
  function st(k, v) {
    try { return v === undefined ? JSON.parse(localStorage.getItem(k)) : localStorage.setItem(k, JSON.stringify(v)); }
    catch (e) { return null; }
  }
  var COL = {
    news: { l: "News", f: [["title", "Title"], ["cat", "Category"], ["author", "Author"], ["date", "Date", "date"], ["image", "Cover photo URL"], ["excerpt", "Excerpt"], ["body", "Article", "textarea"]] },
    events: { l: "Events", f: [["title", "Title"], ["date", "Date", "date"], ["time", "Time"], ["venue", "Venue"], ["type", "Type"], ["image", "Photo URL"], ["desc", "Description", "textarea"]] },
    programmes: { l: "Programmes", f: [["title", "Title"], ["cat", "Category"], ["image", "Cover photo URL"], ["short", "Short description"]] },
    gallery: { l: "Gallery notes", f: [["title", "Caption"], ["cat", "Category"], ["image", "Photo URL"]] }
  };
  var DB = st(K) || { enq: [], news: ANET.news, events: ANET.events, programmes: ANET.programmes, gallery: [] };
  var tab = "over";
  var editId = null;
  function save() { st(K, DB); }
  async function sha(s) {
    var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
  }
  function esc(s) { return String(s || "").replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }

  function render() {
    var auth = sessionStorage.getItem("anet.auth") === "1";
    var pw = st(K + ".pw");
    var host = $("#admin-root");
    if (!auth) {
      host.innerHTML = '<form class="box" id="fa" novalidate style="max-width:460px"><h3>' + (pw ? "Sign in" : "Create the administrator password") + "</h3>" +
        '<p class="note">Prototype: credentials live in this browser only.</p>' +
        '<div class="f"><label>Password</label><input name="pw" type="password" required minlength="8"></div>' +
        '<button class="btn" type="submit">' + (pw ? "Sign in" : "Create password") + '</button><div id="fa-m" style="margin-top:12px"></div></form>';
      $("#fa").onsubmit = async function (e) {
        e.preventDefault();
        var v = this.pw.value;
        var m = $("#fa-m");
        if (v.length < 8) { m.innerHTML = '<div class="err">Use at least 8 characters.</div>'; return; }
        var h = await sha(v);
        var p = st(K + ".pw");
        if (!p) st(K + ".pw", h);
        else if (p !== h) { m.innerHTML = '<div class="err">Incorrect password.</div>'; return; }
        sessionStorage.setItem("anet.auth", "1");
        render();
      };
      return;
    }
    var nav = '<nav aria-label="Admin"><button data-t="over" class="' + (tab === "over" ? "on" : "") + '">Overview</button>' +
      Object.keys(COL).map(function (k) { return '<button data-t="' + k + '" class="' + (tab === k ? "on" : "") + '">' + COL[k].l + "</button>"; }).join("") +
      '<button data-t="enq" class="' + (tab === "enq" ? "on" : "") + '">Enquiries (' + (DB.enq || []).length + ")</button>" +
      '<button id="out">Sign out</button></nav>';
    var main = "";
    if (tab === "over") {
      main = "<h2>Overview</h2><div class=\"stats\">" + Object.keys(COL).map(function (k) {
        return '<div class="stat"><b>' + ((DB[k] || []).length) + "</b>" + COL[k].l + "</div>";
      }).join("") + '<div class="stat"><b>' + (DB.enq || []).length + "</b>Enquiries</div></div>";
    } else if (tab === "enq") {
      main = "<h2>Enquiries</h2><div class=\"scroll\"><table><tr><th>Date</th><th>Type</th><th>Details</th></tr>" +
        (DB.enq || []).map(function (e) {
          return "<tr><td>" + esc((e.at || "").slice(0, 10)) + "</td><td>" + esc(e.kind) + "</td><td>" +
            Object.keys(e.d || {}).map(function (k) { return "<b>" + esc(k) + ":</b> " + esc(e.d[k]); }).join("<br>") + "</td></tr>";
        }).join("") + "</table></div>";
    } else {
      var c = COL[tab];
      if (!DB[tab]) DB[tab] = [];
      var cur = DB[tab].find(function (x) { return x.id === editId; }) || {};
      main = "<h2>" + c.l + "</h2><div class=\"scroll\"><table>" + DB[tab].map(function (x) {
        return "<tr><td>" + esc(x.title || x.name) + '</td><td><button class="btn sm dark" data-ed="' + x.id + '">Edit</button></td></tr>';
      }).join("") + '</table></div><form class="box" id="fx" style="margin-top:22px"><h3>' + (editId ? "Edit" : "Add") + "</h3>" +
        c.f.map(function (f) {
          return '<div class="f"><label>' + f[1] + "</label>" + (f[2] === "textarea" ? '<textarea name="' + f[0] + '" rows="4">' + esc(cur[f[0]] || "") + "</textarea>" : '<input name="' + f[0] + '" type="' + (f[2] || "text") + '" value="' + esc(cur[f[0]] || "") + '">') + "</div>";
        }).join("") + '<button class="btn" type="submit">Save</button></form>';
    }
    host.innerHTML = '<div class="adm">' + nav + "<div>" + main + "</div></div>";
    $$(".adm nav [data-t]").forEach(function (b) { b.onclick = function () { tab = b.getAttribute("data-t"); editId = null; render(); }; });
    var o = $("#out"); if (o) o.onclick = function () { sessionStorage.removeItem("anet.auth"); render(); };
    $$("[data-ed]").forEach(function (b) { b.onclick = function () { editId = b.getAttribute("data-ed"); render(); }; });
    var fx = $("#fx");
    if (fx) fx.onsubmit = function (e) {
      e.preventDefault();
      var r = {};
      COL[tab].f.forEach(function (f) { r[f[0]] = fx[f[0]].value.trim(); });
      if (editId) Object.assign(DB[tab].find(function (x) { return x.id === editId; }), r);
      else { r.id = tab[0] + Date.now().toString(36); DB[tab].unshift(r); }
      editId = null; save(); render();
    };
  }
  render();
})();
