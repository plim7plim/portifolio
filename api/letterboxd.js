const feed = "https://letterboxd.com/vibeplin/rss/";
let cached;
let pending;

async function refresh() {
  const response = await fetch(feed, { signal: AbortSignal.timeout(8500) });
  if (!response.ok) throw new Error("RSS unavailable");
  const xml = await response.text();
  if (!xml.includes("<rss") || !xml.includes("</rss>")) throw new Error("Invalid RSS");
  cached = { xml, expires: Date.now() + 120000 };
}

module.exports = async function letterboxd(req, res) {
  if (!cached || Date.now() >= cached.expires) {
    pending ??= refresh().finally(() => { pending = null; });
    try {
      await pending;
    } catch {
      if (!cached) {
        res.statusCode = 503;
        return res.end("RSS unavailable");
      }
    }
  }
  res.setHeader("Cache-Control", "public, max-age=60, s-maxage=120");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(cached.xml);
};
