// Writes one page per account (arun/index.html, ...) from index.html. Run: node build.js
const fs = require("node:fs");
const path = require("node:path");
global.window = {};
require("./config.js");

const source = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const pages = window.CONFIG.linkAccounts.map((a) => a.page);
if (new Set(pages).size !== pages.length) throw new Error("Two accounts share the same page name");

for (const page of pages) {
  if (!/^[a-z0-9-]+$/.test(page) || page === "tests") throw new Error("Bad page name: " + page);
  const html = source
    .replace("<!doctype html>", "<!doctype html>\n<!-- Made by build.js. Edit ../index.html instead. -->")
    .replace('<html lang="en">', `<html lang="en" data-page="${page}">`)
    .replaceAll('"./', '"../');
  fs.mkdirSync(path.join(__dirname, page), { recursive: true });
  fs.writeFileSync(path.join(__dirname, page, "index.html"), html);
}
console.log("Wrote " + pages.length + " pages: " + pages.join(", "));
