/* Checks that some pasted text contains an X post link from an allowed account.
   Each link is parsed as a URL and its host and path are compared exactly, so
   lookalikes such as x.com.evil.com or evil.com/x.com/... don't pass. */
(function (root) {
  "use strict";
  var HOSTS = ["x.com", "www.x.com", "mobile.x.com", "m.x.com",
    "twitter.com", "www.twitter.com", "mobile.twitter.com", "m.twitter.com"];

  function parse(token) {
    token = token.replace(/^[<("'\u201c]+|[>)"'\u201d.,!]+$/g, "");
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(token)) token = "https://" + token;
    // The URL parser silently rewrites backslashes, so refuse them.
    if (token.indexOf("\\") !== -1) return null;
    try { return new URL(token); } catch (e) { return null; }
  }

  // Returns { ok: true, account } or { ok: false, reason }.
  function check(text, accounts) {
    var tokens = String(text || "").trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return { ok: false, reason: "empty" };
    var allowed = accounts.map(function (a) { return a.toLowerCase(); });
    var reason = "invalid";

    for (var i = 0; i < tokens.length; i++) {
      var url = parse(tokens[i]);
      if (!url || !/^https?:$/.test(url.protocol) || url.username || url.password || url.port) continue;
      if (/^(www\.)?t\.co$/.test(url.hostname)) { reason = "short"; continue; }
      if (HOSTS.indexOf(url.hostname) === -1) continue;

      var parts = url.pathname.split("/").slice(1);
      var known = allowed.indexOf(parts[0].toLowerCase());
      var isPost = /^status(es)?$/i.test(parts[1] || "") && /^\d{5,25}$/.test(parts[2] || "");
      if (isPost && known !== -1) return { ok: true, account: accounts[known] };
      if (isPost) reason = "account";
      else if (/^[a-z0-9_]{1,15}$/i.test(parts[0]) && !parts[1]) reason = "profile";
    }
    return { ok: false, reason: reason };
  }

  if (typeof module !== "undefined" && module.exports) module.exports = check;
  else root.checkPostLink = check;
})(this);
