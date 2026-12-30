const http = require("node:http");
const path = require("node:path");
const fs = require("node:fs");
const letterboxd = require("./api/letterboxd.js");
const localSpotify = require("./lib/spotify-local.cjs");
const types = {
  html: "text/html; charset=utf-8", css: "text/css", js: "text/javascript",
  json: "application/json", pdf: "application/pdf", svg: "image/svg+xml",
  png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp",
  ico: "image/x-icon", gif: "image/gif", mp4: "video/mp4"
};

http.createServer((req, res) => {
  try {
    let file = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (file === "/spotify.html" || file.startsWith("/api/spotify")) return localSpotify(req,res);
    if (file === "/api/letterboxd") return letterboxd(req, res);
    if (file === "/") file = "/index.html";
    if (file.includes("\\") || file.includes(":") || file.split("/").some(s => s.startsWith("."))) throw Error();
    const full = fs.realpathSync(path.join(__dirname, file));
    if (!full.startsWith(__dirname + path.sep) || !fs.statSync(full).isFile()) throw Error();
    res.setHeader("Content-Type", types[path.extname(full).slice(1)] || "application/octet-stream");
    res.setHeader("Cache-Control", "no-cache");
    fs.createReadStream(full).on("error", () => res.destroy()).pipe(res);
  } catch {
    res.writeHead(404).end();
  }
}).listen(5500, "127.0.0.1");
