const client = "66b355f891d04adc96e700b43d81c749";
const callback = "http://127.0.0.1:5500/spotify.html";

async function exchange(fields) {
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    body: new URLSearchParams({client_id: client, ...fields}),
    signal: AbortSignal.timeout(8500),
  });
  if (!res.ok) throw Error(res.status === 400 ? "expired" : "unavailable");
  const data = await res.json();
  if (!data.access_token) throw Error("unavailable");
  return data;
}

// Only return public display fields. Exclude devices, account IDs and timestamps.
function item(value) {
  const url = value?.external_urls?.spotify;
  if (!url?.startsWith("https://open.spotify.com/")) return null;
  const image = (value.album?.images || value.images)?.[0]?.url;
  return {
    name: value.name, external_urls: {spotify:url},
    duration_ms: value.duration_ms,
    artists: value.artists?.map(({name}) => ({name})) || [],
    images: image?.startsWith("https://") ? [{url:image}] : [],
  };
}

function createSpotify(store) {
  let token, expires = 0, blocked = 0, loading, generation = 0;
  const cache = new Map();
  function reset() {
    generation++;
    cache.clear();
    loading = token = undefined;
    expires = blocked = 0;
  }
  function accept(data, refresh) {
    if (data.refresh_token && data.refresh_token !== refresh) store.save(data.refresh_token);
    token = data.access_token;
    expires = Date.now() + (data.expires_in - 60) * 1000;
  }
  async function read(path, ttl, version) {
    const old = cache.get(path);
    if (old?.until > Date.now()) return old.value;
    const r = await fetch("https://api.spotify.com/v1/me/" + path, {
      headers: {Authorization:"Bearer " + token}, signal: AbortSignal.timeout(8500),
    });
    if (version !== generation) return;
    if (r.status === 401) expires = 0;
    if (r.status === 429) blocked = Date.now() + (Number(r.headers.get("retry-after")) || 60) * 1000;
    if (!r.ok) return;
    const body = r.status === 204 ? null : await r.json();
    let value;
    if (path === "player/currently-playing") {
      const song = item(body?.item);
      value = body?.is_playing && song ? {
        item:song, progress_ms:body.progress_ms, is_playing:true,
      } : null;
    } else {
      value = (body?.items || []).map(row => item(row.track || row)).filter(Boolean);
    }
    if (version === generation) cache.set(path, {value, until: Date.now() + ttl});
    return value;
  }
  async function load(version) {
    if (!store.exists()) return {connected:false, reason:"not_configured"};
    if (Date.now() < blocked) throw Error("unavailable");
    if (Date.now() >= expires) {
      const refresh = store.read();
      const data = await exchange({grant_type:"refresh_token",refresh_token:refresh});
      if (version !== generation) return {connected:false};
      accept(data, refresh);
    }
    const [playing, ...lists] = await Promise.allSettled([
      read("player/currently-playing", 12000, version),
      read("top/tracks?time_range=short_term&limit=10", 300000, version),
      read("top/artists?time_range=short_term&limit=10", 300000, version),
      read("player/recently-played?limit=10", 60000, version),
    ]);
    if (version !== generation) return {connected:false};
    return {connected:true, current:playing.value, lists:lists.map(result => result.value)};
  }
  return {
    async authorize(code, verifier) {
      const version = generation;
      const data = await exchange({grant_type:"authorization_code", code,
        redirect_uri:callback, code_verifier:verifier});
      if (!data.refresh_token || version !== generation) throw Error("unavailable");
      reset();
      accept(data);
    },
    disconnect() { store.clear(); reset(); },
    async serve(req,res) {
      res.setHeader("Content-Type","application/json; charset=utf-8");
      res.setHeader("Cache-Control","no-store");
      try {
        const version = generation;
        loading ??= load(version).finally(() => { if (version === generation) loading = undefined; });
        res.end(JSON.stringify(await loading));
      } catch(error) {
        const expired = error.message === "expired";
        res.statusCode = expired ? 200 : 503;
        res.end(JSON.stringify({connected:false,expired}));
      }
    },
  };
}
module.exports = {createSpotify,client,callback};
