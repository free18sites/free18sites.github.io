(function () {
  "use strict";
  var cfg = window.CONFIG;
  var $ = function (id) { return document.getElementById(id); };
  var PREFIX = "latelist_v1_";
  var store = {
    get: function (k) { try { return localStorage.getItem(PREFIX + k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(PREFIX + k, String(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(PREFIX + k); } catch (e) {} }
  };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function setMsg(node, text, kind) {
    node.textContent = text;
    node.className = "msg" + (kind ? " " + kind : "");
  }
  function finishStep(step) {
    step.classList.add("done");
    step.querySelector(".step-check").hidden = false;
  }

  var total = cfg.categories.reduce(function (n, c) { return n + c.sites.length; }, 0);
  // A personal page (made by build.js) names its account on <html data-page="...">.
  var page = document.documentElement.dataset.page || "";
  var accounts = cfg.linkAccounts
    .filter(function (a) { return !page || a.page === page; })
    .map(function (a) { return a.handle; });
  var single = accounts.length === 1;
  var postKey = page ? "post_" + page : "post";
  var ageDone = false, postDone = false, unlocked = false;

  document.querySelectorAll("[data-count]").forEach(function (n) { n.textContent = total; });
  if (single) $("postHelp").textContent = "Any post by this account will do. On the post, tap share, then copy link.";
  accounts.forEach(function (a) {
    var link = el("a", "", "@" + a), li = el("li");
    link.href = "https://x.com/" + a; link.target = "_blank"; link.rel = "noopener";
    li.append(link);
    $("accountList").append(li);
  });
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
      var list = el("ol", unlocked ? "cards" : "rows");
      cat.sites.forEach(function (site) { list.append(unlocked ? card(site, ++n) : lockedRow(++n)); });
      box.append(list);
    });
  }
  function lockedRow(n) {
    var li = el("li");
    li.append(el("span", "rank", n), el("span", "name", "Site " + n), el("span", "tag", "Locked 🔒"));
    return li;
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

  /* ---- Follow steps. The page can't see whether someone really followed;
     it only knows they opened X and came back after a while. ---- */
  var follows = cfg.followAccounts.map(function (handle, i) {
    var key = "follow_" + handle.toLowerCase(), at = "@" + handle;
    var step = el("div", "step"), label = el("p", "step-label"), check = el("span", "step-check", "✓");
    check.hidden = true;
    check.setAttribute("aria-hidden", "true");
    label.append(el("span", "step-num", ("0" + (i + 3)).slice(-2)), el("span", "", "Follow " + at), check);
    var btn = el("a", "btn red big", "Open " + at + " ↗");
    btn.href = "https://x.com/" + handle; btn.target = "_blank"; btn.rel = "noopener";
    var msg = el("p", "msg");
    msg.setAttribute("role", "status");
    step.append(label, el("p", "helper", "Open the profile on X, follow, and return to this tab."), btn, msg);
    $("followSteps").append(step);

    var f = { at: at, done: false, started: 0, left: false };
    f.finish = function () {
      f.done = true;
      store.set(key, "1"); store.del(key + "_started");
      finishStep(step);
      btn.classList.add("spent");
      btn.setAttribute("aria-disabled", "true");
      btn.tabIndex = -1;
      setMsg(msg, "Done, thanks.", "ok");
    };
    f.back = function () {
      if (f.done || !f.started || !f.left) return;
      var away = Date.now() - f.started;
      f.started = 0; f.left = false;
      if (away >= cfg.minAwaySeconds * 1000) return f.finish();
      store.del(key + "_started");
      setMsg(msg, "That was quick. Open " + at + " again and take a few seconds to follow.", "error");
    };
    btn.addEventListener("click", function (e) {
      if (f.done) { e.preventDefault(); return; }
      f.started = Date.now(); f.left = false;
      store.set(key + "_started", f.started);
      setMsg(msg, "Waiting for you to come back from X…");
    });
    // Phones may reload this tab while X is open, so pick up where we left off.
    if (store.get(key) === "1") f.finish();
    else if ((f.started = Number(store.get(key + "_started")) || 0)) f.left = true;
    return f;
  });

  /* ---- Progress ---- */
  function refresh() {
    var steps = follows.length + 2;
    var done = Number(ageDone) + Number(postDone) + follows.filter(function (f) { return f.done; }).length;
    $("progressText").textContent = done + " of " + steps + " done";
    $("progressFill").style.width = (done / steps * 100) + "%";
    $("progressFill").classList.toggle("full", done === steps);
    if (done < steps || unlocked) return;
    unlocked = true;
    renderList();
    $("listState").textContent = "Open ✓";
    $("listState").classList.add("open");
    $("safetyBox").hidden = false;
    var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    $("listHead").scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  }

  function finishAge() {
    ageDone = true;
    store.set("age", "1");
    $("ageBtn").textContent = "Confirmed ✓";
    $("ageBtn").classList.add("done");
    $("ageBtn").disabled = true;
    finishStep($("stepAge"));
  }
  $("ageBtn").addEventListener("click", function () { finishAge(); refresh(); });

  var ERRORS = {
    empty: "Paste a post link first.",
    short: "Short t.co links hide the account. Open the post and copy its full link.",
    account: "That post is from a different account. " + (single ? "Use a post by @" + accounts[0] + "." : "Use a post by one of the accounts listed above."),
    profile: "That link goes to a profile. Open one of the posts and copy that link.",
    invalid: "That isn’t a post link from X. It should look like x.com/" + accounts[0] + "/status/…"
  };
  function finishPost(value) {
    postDone = true;
    store.set(postKey, value);
    $("postInput").value = value;
    $("postInput").disabled = true;
    $("postInput").removeAttribute("aria-invalid");
    $("verifyBtn").textContent = "Link accepted ✓";
    $("verifyBtn").classList.add("done");
    $("verifyBtn").disabled = true;
    setMsg($("verifyMsg"), "");
    finishStep($("stepPost"));
  }
  function verify() {
    if (postDone) return;
    var value = $("postInput").value.trim();
    var result = window.checkPostLink(value, accounts);
    if (result.ok) { finishPost(value); refresh(); return; }
    $("postInput").setAttribute("aria-invalid", "true");
    setMsg($("verifyMsg"), ERRORS[result.reason], "error");
    $("postInput").focus();
  }
  $("verifyBtn").addEventListener("click", verify);
  $("postInput").addEventListener("keydown", function (e) { if (e.key === "Enter") verify(); });
  $("postInput").addEventListener("input", function () {
    $("postInput").removeAttribute("aria-invalid");
    setMsg($("verifyMsg"), "");
  });

  function away() { follows.forEach(function (f) { if (f.started) f.left = true; }); }
  function back() {
    if (document.hidden) return;
    follows.forEach(function (f) { f.back(); });
    refresh();
  }
  window.addEventListener("blur", away);
  window.addEventListener("pagehide", away);
  window.addEventListener("focus", back);
  window.addEventListener("pageshow", back);
  document.addEventListener("visibilitychange", function () { document.hidden ? away() : back(); });

  renderList();
  if (store.get("age") === "1") finishAge();
  var saved = store.get(postKey);
  if (saved && window.checkPostLink(saved, accounts).ok) finishPost(saved);
  back();
  refresh();
})();
