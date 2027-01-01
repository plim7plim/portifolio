const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const {execFileSync} = require("node:child_process");
const {createSpotify, client, callback} = require("./spotify.cjs");
const origin = new URL(callback).origin;
const dir = path.join(process.env.LOCALAPPDATA || require("node:os").homedir(), "PlinioPortfolio");
const file = path.join(dir,"spotify.dpapi");

// Windows DPAPI binds the refresh token to the current Windows account.
// Pass values through stdin, never through command-line arguments.
function protect(value, decrypt = false) {
  const script = [
    "$ErrorActionPreference='Stop'",
    "Add-Type -AssemblyName System.Security",
    "$bytes=[Convert]::FromBase64String([Console]::In.ReadToEnd())",
    "$result=[Security.Cryptography.ProtectedData]::"+(decrypt?"Unprotect":"Protect")+"($bytes,$null,'CurrentUser')",
    "[Console]::Write([Convert]::ToBase64String($result))",
  ].join(";");
  const output = execFileSync("powershell.exe",["-NoProfile","-NonInteractive","-Command",script], {
    input:Buffer.from(value).toString("base64"), windowsHide:true, encoding:"utf8",
    timeout:10000, stdio:["pipe","pipe","pipe"],
  });
  return Buffer.from(output,"base64");
}
const spotify = createSpotify({
  exists: () => fs.existsSync(file),
  read: () => protect(fs.readFileSync(file),true).toString(),
  save(value) {
    fs.mkdirSync(dir,{recursive:true});
    fs.writeFileSync(file+".tmp",protect(value));
    fs.renameSync(file+".tmp",file);
  },
  clear: () => fs.rmSync(file,{force:true}),
});
let pending;
const random = () => crypto.randomBytes(48).toString("base64url");
module.exports = async function localSpotify(req,res) {
  if (req.headers.host !== new URL(callback).host) return res.writeHead(403).end();
  const url = new URL(req.url,origin);
  res.setHeader("Cache-Control","no-store");
  res.setHeader("Referrer-Policy","no-referrer");
  if (url.pathname === "/api/spotify") return spotify.serve(req,res);
  const redirect = target => res.writeHead(303,{Location:target}).end();
  try {
    if (url.pathname === "/spotify.html") {
      const query = url.searchParams;
      const cookie = req.headers.cookie?.split(";").map(v=>v.trim()).find(v=>v.startsWith("spotifyFlow="));
      if (query.has("error")) throw Error("denied");
      if (!pending || pending.expires < Date.now()) throw Error("session_expired");
      if (pending.state !== query.get("state") || cookie !== "spotifyFlow="+pending.cookie || !query.get("code")) throw Error("invalid_session");
      const {verifier} = pending;
      pending = null;
      res.setHeader("Set-Cookie","spotifyFlow=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0");
      await spotify.authorize(query.get("code"),verifier);
      return redirect("/#spotify");
    }
    if (req.method !== "POST" || req.headers.origin !== origin) return res.writeHead(403).end();
    if (url.pathname === "/api/spotify/disconnect") {
      pending = null;
      spotify.disconnect();
      return redirect("/#spotify");
    }
    if (url.pathname !== "/api/spotify/connect") return res.writeHead(404).end();
    pending = {verifier:random(),state:random(),cookie:random(),expires:Date.now()+1800000};
    res.setHeader("Set-Cookie","spotifyFlow="+pending.cookie+"; HttpOnly; SameSite=Lax; Path=/; Max-Age=1800");
    const params = new URLSearchParams({
      client_id:client, response_type:"code", redirect_uri:callback, state:pending.state,
      scope:"user-read-currently-playing user-read-recently-played user-top-read",
      code_challenge_method:"S256",
      code_challenge:crypto.createHash("sha256").update(pending.verifier).digest("base64url"),
    });
    redirect("https://accounts.spotify.com/authorize?"+params);
  } catch(error) {
    const reason = ["denied", "session_expired", "invalid_session", "expired"].includes(error.message) ? error.message : "unavailable";
    redirect("/?spotify=error&reason="+reason+"#spotify");
  }
};
