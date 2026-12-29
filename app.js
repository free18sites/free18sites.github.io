(function () {
  "use strict";
  var cfg = window.CONFIG;
  var $ = function (id) { return document.getElementById(id); };
  var PREFIX = "latelist_v1_";
  var store = {
    get: function (k) { try { return localStorage.getItem(PREFIX + k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(PREFIX + k, String(v)); } catch (e) {} }
  };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  var total = cfg.categories.reduce(function (n, c) { return n + c.sites.length; }, 0);
  // A personal page (made by build.js) names its account on <html data-page="...">.
  var page = document.documentElement.dataset.page || "";
  var own = cfg.accounts.filter(function (a) { return a.page === page; })[0];
  var follow = own ? [own.handle] : cfg.mainPageFollow;

  document.querySelectorAll("[data-count]").forEach(function (n) { n.textContent = total; });
  follow.forEach(function (handle) {
    var link = el("a", "btn ghost", "@" + handle + " ↗");
    link.href = "https://x.com/" + handle; link.target = "_blank"; link.rel = "noopener";
    $("followLinks").append(link);
  });
  $("follow").hidden = !follow.length;
  if (cfg.promo && cfg.promo.url) {
    $("promo").href = cfg.promo.url;
    $("promo").textContent = cfg.promo.text + " ↗";
    $("promo").hidden = false;
    $("promoTagline").textContent = cfg.promo.tagline;
    $("promoTagline").hidden = !cfg.promo.tagline;
  }

  /* ---- List ---- */
  function renderList() {
    var box = $("listBox"), n = 0;
    box.textContent = "";
    cfg.categories.forEach(function (cat) {
      var head = el("div", "cat-head");
      head.append(el("h3", "", cat.title), el("span", "count", cat.sites.length + (cat.sites.length === 1 ? " site" : " sites")));
      box.append(head);
      var list = el("ol");
      cat.sites.forEach(function (site) { list.append(card(site, ++n)); });
      box.append(list);
    });
  }
  function card(site, n) {
    var li = el("li", "card"), head = el("div", "card-head"), actions = el("div", "card-actions");
    head.append(el("span", "rank", n), el("h4", "", site.name));
    li.append(head, el("p", "", site.note));
    if (site.warn) li.append(el("p", "warn", "Heads up: " + site.warn));
    var open = el("a", "btn red", "Visit ↗");
    open.href = site.url; open.target = "_blank"; open.rel = "noopener noreferrer";
    open.setAttribute("aria-label", "Visit " + site.name);
    var copy = el("button", "btn ghost", "Copy link");
    copy.type = "button";
    copy.addEventListener("click", function () {
      var reset = function (label) {
        copy.textContent = label;
        setTimeout(function () { copy.textContent = "Copy link"; }, 1600);
      };
      if (!navigator.clipboard) return reset("Can’t copy");
      navigator.clipboard.writeText(site.url).then(function () { reset("Copied ✓"); }, function () { reset("Can’t copy"); });
    });
    actions.append(open, copy);
    li.append(actions);
    return li;
  }

  /* ---- Age check ---- */
  function showList() {
    renderList();
    $("gate").hidden = true;
    $("content").hidden = false;
  }
  $("ageBtn").addEventListener("click", function () {
    store.set("age", "1");
    showList();
    $("listHead").scrollIntoView();
  });
  if (store.get("age") === "1") showList();
})();
