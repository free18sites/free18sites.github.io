// Run with: node --test
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs"), path = require("node:path");
global.window = {};
require("../config.js");
const { accounts, categories } = window.CONFIG;
const read = (...p) => fs.readFileSync(path.join(__dirname, "..", ...p), "utf8").replace(/\r/g, "");

test("accounts have unique pages and handles", () => {
  assert.equal(new Set(accounts.map((a) => a.page)).size, accounts.length);
  assert.equal(new Set(accounts.map((a) => a.handle.toLowerCase())).size, accounts.length);
});
test("every listed site is a unique https link", () => {
  const urls = categories.flatMap((c) => c.sites.map((s) => s.url));
  for (const u of urls) assert.equal(new URL(u).protocol, "https:");
  assert.equal(new Set(urls).size, urls.length);
});
test("every account's page is up to date with index.html", () => {
  const body = (s) => s.slice(s.indexOf("<body>")).replaceAll('"../', '"./');
  for (const { page } of accounts) {
    const html = read(page, "index.html");
    assert.ok(html.includes(`data-page="${page}"`));
    assert.equal(body(html), body(read("index.html")));
  }
});
test("every id used in app.js exists in index.html", () => {
  for (const [, id] of read("app.js").matchAll(/\$\("(\w+)"\)/g))
    assert.ok(read("index.html").includes(`id="${id}"`), id);
});
