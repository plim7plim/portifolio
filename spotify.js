import { t } from "./i18n.js?v=vinyl2";
const local = location.origin === "http://127.0.0.1:5500";

const find = selector => document.querySelector(selector);
const settings = find("#music-settings");

const message = find("#music-message");
const publicStatus = find("#music-public-status");
let statusKey = "";
function showStatus(key) {
  statusKey = key;
  publicStatus.hidden = !key;
  publicStatus.textContent = key ? t(key) : "";
}
const panel = find("#music-personal");
const now = find("#music-now");
const jump = find(".music-jump span");
const shelf = find(".music-shelf");
const tabs = [...document.querySelectorAll(".music-tabs button")];
const auto = find("#music-auto");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let paused = reduced.matches;
let current, started, busy = false, selected = 0;
const lists = [[], [], []];

function card(item) {
  const link = document.createElement("a");
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.href = item.external_urls.spotify;
  const cover = item.album?.images?.[0] || item.images?.[0];
  if (cover) {
    const image = new Image(160,160);
    image.alt = "";
    image.src = cover.url;
    link.append(image);
  }
  const info = document.createElement("span");
  const name = document.createElement("strong");
  name.textContent = item.name;
  info.append(name, item.artists?.map(a => a.name).join(", ") || "Spotify ↗");
  link.append(info);
  return link;
}
function renderNow() {
  const playing = current?.is_playing && current.item?.external_urls?.spotify;
  jump.textContent = playing ? current.item.name + " · " + current.item.artists.map(a=>a.name).join(", ") : t("music.jump");
  if (!playing) {
    now.textContent = t(current === undefined ? "music.error" : "music.silent");
    return;
  }
  const bar = document.createElement("progress");
  bar.max = current.item.duration_ms;
  bar.value = current.progress_ms || 0;
  bar.setAttribute("aria-label", t("music.now"));
  now.replaceChildren(t("music.now"), card(current.item), bar);
}
function renderShelf() {
  tabs.forEach((tab,i) => tab.setAttribute("aria-pressed", String(i === selected)));
  const items = lists[selected];
  const cards = items?.filter(item => item?.external_urls?.spotify).map(card);
  shelf.replaceChildren(...(cards?.length ? cards : [t(items ? "music.empty" : "music.error")]));
  shelf.scrollLeft = 0;
  auto.hidden = !cards?.length;
  auto.textContent = t(paused ? "film.play" : "film.pause");
}
async function sync() {
  if (document.hidden || busy) return;
  busy = true;
  try {
    const response = await fetch("/api/spotify", {cache:"no-store", signal:AbortSignal.timeout(25000)});
    if (!response.ok) throw Error();
    const data = await response.json();
    panel.hidden = !data.connected;
    find("#music-login").hidden = data.connected;
    find("#music-logout").hidden = !data.connected;
    if (!data.connected) {
      showStatus("music.disconnected");
      current = null;
      jump.textContent = t("music.jump");
      now.replaceChildren();
      shelf.replaceChildren();
      lists.fill(null);
      if (data.expired) message.textContent = "Autorização expirada. Conecte novamente.";
      return;
    }
    showStatus("");
    message.textContent = local ? t("music.localConnected") : "";
    current = data.current;
    started = Date.now();
    renderNow();
    if (JSON.stringify(lists) !== JSON.stringify(data.lists)) {
      lists.splice(0,3,...data.lists);
      renderShelf();
    }
  } catch {
    showStatus("music.error");
    current = undefined;
    renderNow();
    if (local) message.textContent = t("music.error");
  } finally { busy = false; }
}
if (local) {
  settings.hidden = false;
  sessionStorage.removeItem("portfolio.spotify");
  sessionStorage.removeItem("portfolio.spotify.pending");
  if (new URLSearchParams(location.search).get("spotify") === "error") {
    const reason = new URLSearchParams(location.search).get("reason");
    message.textContent = reason === "session_expired"
      ? "A sessão de conexão expirou. Clique em conectar para iniciar novamente."
      : reason === "invalid_session"
        ? "A sessão não foi reconhecida. Inicie e conclua a conexão neste mesmo navegador."
        : "Não foi possível conectar. Tente autorizar novamente.";
    history.replaceState(null,"","/#spotify");
  }
}
function initListening() {
  tabs.forEach((button,i) => button.onclick = () => { selected = i; renderShelf(); });
  auto.onclick = () => {
    paused = !paused;
    auto.textContent = t(paused ? "film.play" : "film.pause");
  };
  document.addEventListener("i18n:change", () => {
    showStatus(statusKey);
    if (!panel.hidden) { renderNow(); renderShelf(); }
  });
  sync();
    setInterval(sync,15000);
    document.addEventListener("visibilitychange",sync);
    setInterval(() => {
      const bar = now.querySelector("progress");
      if (bar && current) bar.value = (current.progress_ms || 0) + Date.now() - started;
    },1000);
    setInterval(() => {
      if (panel.hidden || paused || reduced.matches || auto.hidden || document.hidden ||
          shelf.matches(":focus-within") || (matchMedia("(hover: hover)").matches && shelf.matches(":hover"))) return;
      const rect = shelf.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) return;
      if (shelf.scrollLeft + shelf.clientWidth >= shelf.scrollWidth - 2) shelf.scrollLeft = 0;
      else shelf.scrollBy({left:shelf.firstElementChild.offsetWidth + 16,behavior:"smooth"});
    },2800);
}
initListening();
const choices = [...document.querySelectorAll(".music-choices button")];
const toggle = find(".playlist-link");
const player = find("#playlist-frame");
const frame = player.querySelector("iframe");
const cover = find(".music-art img");
const caption = find(".music-copy p");

function showPlayer(open) {
  player.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.firstElementChild.textContent = open ? "×" : "▶";
  const label = toggle.lastElementChild;
  label.dataset.i18n = open ? "music.hide" : "music.embed";
  label.textContent = t(label.dataset.i18n);
  if (open) {
    frame.src = choices.find(button => button.getAttribute("aria-pressed") === "true").dataset.player;
    player.scrollIntoView({ block: "nearest", behavior: reduced.matches ? "instant" : "smooth" });
  } else frame.removeAttribute("src");
}
toggle.onclick = () => showPlayer(player.hidden);
choices.forEach((button, i) => {
  button.onclick = () => {
    if (button.getAttribute("aria-pressed") === "true") return;
    choices.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    for (const link of document.querySelectorAll(".music-stage a")) link.href = button.dataset.link;
    cover.src = button.querySelector("img").src;
    cover.alt = button.querySelector("span").textContent;
    find(".playlist-name").textContent = cover.alt;
    find(".choice-heading small").textContent = String(i + 1).padStart(2,"0") + " / " + String(choices.length).padStart(2,"0");
    frame.title = "Spotify · " + cover.alt;
    caption.dataset.i18n = ["music.caption", "music.french", "music.personal"][i];
    caption.textContent = t(caption.dataset.i18n);
    if (!player.hidden) frame.src = button.dataset.player;
    if (!reduced.matches) {
      cover.animate([{opacity:.5, transform:"translateX(8px)"}, {opacity:1, transform:"none"}], {duration:320});
    }
  };
});
