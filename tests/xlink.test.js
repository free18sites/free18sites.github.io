// Run with: node --test
const test = require("node:test");
const assert = require("node:assert");
const check = require("../xlink.js");
global.window = {};
require("../config.js");
const accounts = window.CONFIG.linkAccounts;
const run = (s) => check(s, accounts);
const P = "/status/1234567890123456789";

test("12 accounts, no duplicates", () =>
  assert.equal(new Set(accounts.map((a) => a.toLowerCase())).size, 12));
for (const a of accounts) test("accepts posts by " + a, () => {
  assert.equal(run("https://x.com/" + a + P).account, a);
  assert.equal(run("https://x.com/" + a.toUpperCase() + P).account, a);
  assert.equal(run("https://x.com/" + a).reason, "profile");
});

for (const s of [
  "https://x.com/imarun_chauhan" + P,
  "https://x.com/Krishnasagrawal" + P,
  "https://X.com/IMARUN_CHAUHAN" + P,
  "https://x.com/krishnasagrawal" + P + "?s=20&t=abc",
  "x.com/imarun_chauhan" + P,
  "http://www.x.com/imarun_chauhan" + P + "/photo/1",
  "https://twitter.com/imarun_chauhan" + P,
  "https://mobile.twitter.com/Krishnasagrawal" + P + "/",
  "look at this https://x.com/imarun_chauhan" + P + " nice",
]) test("accepts " + s, () => assert.equal(run(s).ok, true));

for (const [s, reason] of [
  ["", "empty"], ["   ", "empty"],
  ["https://x.com/Ryanhlx" + P, "account"],
  ["https://x.com/imarun_chauhan2" + P, "account"],
  ["https://x.com/ximarun_chauhan" + P, "account"],
  ["https://x.com/i" + P + "?u=imarun_chauhan", "account"],
  ["https://x.com/imarun_chauhan", "profile"],
  ["https://t.co/abc123", "short"],
  ["https://x.com.evil.com/imarun_chauhan" + P, "invalid"],
  ["https://evilx.com/imarun_chauhan" + P, "invalid"],
  ["https://evil.com/x.com/imarun_chauhan" + P, "invalid"],
  ["https://evil.com/?u=https://x.com/imarun_chauhan" + P, "invalid"],
  ["https://x.com@evil.com/imarun_chauhan" + P, "invalid"],
  ["https://evil.com\\@x.com/imarun_chauhan" + P, "invalid"],
  ["https://\u0445.com/imarun_chauhan" + P, "invalid"],
  ["https://x.com:8443/imarun_chauhan" + P, "invalid"],
  ["ftp://x.com/imarun_chauhan" + P, "invalid"],
  ["javascript:alert(1)//x.com/imarun_chauhan" + P, "invalid"],
  ["https://x.com/imarun_chauhan/status/abc", "invalid"],
  ["https://x.com/imarun_chauhan/status/", "invalid"],
  ["https://x.com/imarun_chauhan/likes", "invalid"],
  ["https://x.com//imarun_chauhan" + P, "invalid"],
  ["https://x.com/", "invalid"], ["hello", "invalid"], ["https://", "invalid"],
]) test("rejects " + JSON.stringify(s), () => assert.deepEqual(run(s), { ok: false, reason }));
