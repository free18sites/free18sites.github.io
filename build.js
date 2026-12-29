// Writes one page per account (arun/index.html, ...) from index.html.
// Run it after any change, before committing: node build.js
const fs = require("node:fs");
const path = require("node:path");
global.window = {};
require("./config.js");

// Add a version to each script and style link, so browsers never mix old cached files with new pages.
const read = (f) => fs.readFileSync(path.join(__dirname, f), "utf8").replace(/\r/g, "");
const version = (f) => require("node:crypto").createHash("sha256").update(read(f)).digest("hex").slice(0, 8);
for (const f of ["index.html", "404.html"]) {
  fs.writeFileSync(path.join(__dirname, f), read(f).replace(
    /"(\.?\/)(style\.css|config\.js|xlink\.js|app\.js)(\?v=\w+)?"/g,
    (_, dir, file) => `"${dir}${file}?v=${version(file)}"`));
}

const source = read("index.html");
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
