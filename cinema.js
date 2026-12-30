import { t } from "./i18n.js?v=ranking2";

const filmGrid = document.querySelector(".film-grid");
let tickets = [...filmGrid.children].map(ticket => ticket.cloneNode(true));
const filters = document.querySelectorAll(".film-filter button");
const reviewDialog = document.querySelector("#review");
const searchPanel = document.querySelector("#todas");
const search = searchPanel.querySelector("input");
const archive = new Map();
const normalize = text => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
let activeFilter = location.hash === "#maiores-notas" ? 1 : location.hash === "#todas" ? 4 : location.hash === "#cinema-absoluto" ? 2 : 0;
window.addEventListener("hashchange", () => {
  if (location.hash === "#maiores-notas") filters[1].click();
  if (location.hash === "#todas") filters[4].click();
  if (location.hash === "#cinema-absoluto") filters[2].click();
});

const recent = document.querySelector("#latest-film");
const score = ticket => Number(ticket.dataset.score);
const locale = () => document.documentElement.lang;

function relativeDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const day = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  return new Intl.RelativeTimeFormat(locale(), { numeric: "auto" }).format((day - today) / 86400000, "day");
}

function decorate(ticket) {
  const labels = ["zero", "one", "two", "three", "four", "five"];
  ticket.querySelector("button").textContent = t("film.read");
  const spoiler = ticket.querySelector('[data-i18n="film.spoiler"]');
  if (spoiler) spoiler.textContent = t("film.spoiler");
  const rating = score(ticket);
  const tier = rating === 5 ? 5 : rating >= 4 ? 4 : rating > 2 ? 3 : Math.ceil(rating);
  const caption = document.createElement("span");
  caption.className = "verdict";
  caption.textContent = t("film." + labels[tier]);
  const time = document.createElement("time");
  time.dateTime = ticket.dataset.watched;
  time.textContent = relativeDate(time.dateTime);
  ticket.querySelector(".excerpt").before(caption);
  ticket.querySelector(".stub").append(time);
  return ticket;
}

function diaryEntries() {
  const all = new Map(archive);
  for (const ticket of tickets) all.set(ticket.querySelector("a").href, ticket);
  return [...all.values()];
}

function renderStats() {
  const ratings = diaryEntries().map(score).filter(Boolean);
  document.querySelector(".rating-count").textContent = ratings.length;
  const average = ratings.reduce((sum, n) => sum + n, 0) / ratings.length;
  document.querySelector(".rating-summary b").textContent = ratings.length
    ? average.toLocaleString(locale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : "—";
  const bars = document.querySelector(".rating-bars");
  bars.replaceChildren();
  for (let stars = 5; stars > 0; stars--) {
    const count = ratings.filter(n => Math.ceil(n) === stars).length;
    const row = document.createElement("div");
    const track = document.createElement("span");
    const band = stars === 1 ? "½–1" : (stars - 1) + "½–" + stars;
    track.style.setProperty("--share", 100 * count / (ratings.length || 1) + "%");
    row.append(band + " ★", track, String(count));
    bars.append(row);
  }
}

// Personal picks stay visible even when they leave the recent diary.
const favorites = [
  {
    title: "Call of the Night",
    slug: "call-of-the-night",
    poster: "https://a.ltrbxd.com/resized/film-poster/9/3/0/0/0/1/930001-call-of-the-night-0-600-0-900-crop.jpg?v=1dae0147c5",
  },
  {
    title: "Interestelar",
    slug: "interstellar",
    poster: "https://a.ltrbxd.com/resized/film-poster/1/1/7/6/2/1/117621-interstellar-0-600-0-900-crop.jpg?v=7ad89e6666",
  },
  {
    title: "Kill Bill: The Whole Bloody Affair",
    slug: "kill-bill-the-whole-bloody-affair",
    poster: "https://a.ltrbxd.com/resized/film-poster/3/4/8/4/3/9/348439-kill-bill-the-whole-bloody-affair-0-600-0-900-crop.jpg?v=5d08ead101",
  },
  {
    title: "Cowboy Bebop",
    slug: "cowboy-bebop",
    poster: "https://a.ltrbxd.com/resized/film-poster/6/0/7/2/2/1/607221-cowboy-bebop-0-600-0-900-crop.jpg?v=7d3ec1c167",
  },
  {
    title: "Duna: Parte Dois",
    slug: "dune-part-two",
    poster: "https://a.ltrbxd.com/resized/film-poster/6/1/7/4/4/3/617443-dune-part-two-0-600-0-900-crop.jpg?v=cc533700f8",
  },
  {
    title: "Lazarus",
    slug: "lazarus-2025-3",
    poster: "https://a.ltrbxd.com/resized/film-poster/1/3/8/3/3/4/5/1383345-lazarus-2025-3-0-600-0-900-crop.jpg?v=00a66622b6",
  },
  {
    title: "Star Wars: Episódio III – A Vingança dos Sith",
    slug: "star-wars-episode-iii-revenge-of-the-sith",
    poster: "https://a.ltrbxd.com/resized/film-poster/5/0/7/0/9/50709-star-wars-episode-iii-revenge-of-the-sith-0-600-0-900-crop.jpg?v=cdb8caab10",
  },
  {
    title: "The Queen’s Gambit",
    slug: "the-queens-gambit",
    poster: "https://a.ltrbxd.com/resized/film-poster/6/6/8/0/7/7/668077-the-queen-s-gambit-0-600-0-900-crop.jpg?v=13d0025c03",
  },
];

function favoriteCards() {
  const order = slug => anime.has(slug) ? 2 : slug === "the-queens-gambit" ? 1 : 0;
  return [...favorites].sort((a, b) => order(a.slug) - order(b.slug)).map(({ title, slug, poster }) => {
    const card = document.createElement("article");
    card.className = "ticket favorite";
    const link = document.createElement("a");
    link.href = "https://letterboxd.com/film/" + slug + "/";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const image = new Image(600, 900);
    image.alt = "";
    image.src = poster;
    const name = document.createElement("strong");
    name.textContent = title;
    const badge = document.createElement("span");
    badge.className = "stub";
    badge.textContent = "♥ " + t("film.pick");
    link.append(image, name, badge);
    card.append(link);
    return card;
  });
}

function renderFilms() {
  const latest = decorate(tickets[0].cloneNode(true));
  latest.hidden = false;
  const tag = document.createElement("span");
  tag.className = "premiere";
  tag.textContent = t("film.latest");
  latest.prepend(tag);
  const link = latest.querySelector("a");
  const title = link.querySelector("strong");
  link.setAttribute("aria-label", title.textContent + " · Letterboxd");
  link.after(title);
  recent.replaceChildren(latest);
  renderStats();

  renderSelection();
}

// Anime takes precedence over the film/TV format in the feed.
const anime = new Set([
  "insomniacs-after-school-2023", "gurren-lagann", "jojos-bizarre-adventure-golden-wind",
  "chainsaw-man-the-movie-reze-arc", "shangri-la-frontier", "call-of-the-night",
  "darling-in-the-franxx", "mob-psycho-100-reigen-the-miraculous-unknown",
  "vinland-saga", "demon-slayer-kimetsu-no-yaiba-infinity-castle",
  "hunter-x-hunter-phantom-rouge", "monster-2004", "i-want-to-eat-your-pancreas",
  "frieren-beyond-journeys-end", "cowboy-bebop", "sonny-boy-2021", "lazarus-2025-3",
]);
const series = new Set(["blue-eye-samurai", "mr-robot_dec0d3ddoc"]);
const priority = ["movie", "series", "anime"];

function topRated() {
  const best = new Map();
  const ranked = diaryEntries()
    .filter(ticket => score(ticket) >= 4.5)
    .sort((a, b) => score(b) - score(a) || b.dataset.watched.localeCompare(a.dataset.watched));
  for (const ticket of ranked) {
    const title = ticket.querySelector("a").pathname.split("/film/")[1].split("/")[0];
    if (best.has(title)) continue;
    ticket.dataset.kind = anime.has(title) ? "anime"
      : series.has(title) || ticket.dataset.tv === "true" ? "series" : "movie";
    best.set(title, ticket);
  }
  return [...best.values()].sort((a, b) =>
    priority.indexOf(a.dataset.kind) - priority.indexOf(b.dataset.kind));
}

const controls = document.querySelector(".ranking-controls");
const [play, prev, next] = controls.querySelectorAll("button");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let paused = motion.matches;
let visible = false;
let hovering = false;
let timer;

function scheduleRanking() {
  clearTimeout(timer);
  play.textContent = paused ? "▶" : "Ⅱ";
  play.setAttribute("aria-label", t(paused ? "film.play" : "film.pause"));
  if (paused || controls.hidden || !visible || document.hidden || hovering ||
      reviewDialog.open || filmGrid.matches(":focus-within") ||
      filmGrid.scrollWidth <= filmGrid.clientWidth) return;
  timer = setTimeout(() => {
    if (next.disabled) filmGrid.scrollTo({ left: 0, behavior: "instant" });
    else moveRanking(1);
    scheduleRanking();
  }, 2000);
}

play.addEventListener("click", () => {
  paused = !paused;
  scheduleRanking();
});
motion.addEventListener("change", () => {
  paused = motion.matches;
  scheduleRanking();
});
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  scheduleRanking();
}).observe(filmGrid);
filmGrid.addEventListener("pointerenter", event => {
  hovering = event.pointerType === "mouse";
  scheduleRanking();
});
filmGrid.addEventListener("pointerleave", () => {
  hovering = false;
  scheduleRanking();
});
filmGrid.addEventListener("pointerdown", () => clearTimeout(timer));
for (const event of ["pointerup", "pointercancel", "focusin", "focusout", "scrollend"]) {
  filmGrid.addEventListener(event, scheduleRanking);
}
document.addEventListener("visibilitychange", scheduleRanking);
reviewDialog.addEventListener("close", scheduleRanking);
function rankingStep() {
  return parseFloat(getComputedStyle(filmGrid.firstElementChild).width) + parseFloat(getComputedStyle(filmGrid).columnGap);
}
function updateRanking() {
  if (controls.hidden) return;
  const total = filmGrid.childElementCount;
  const step = rankingStep();
  const first = Math.round(filmGrid.scrollLeft / step) + 1;
  const last = Math.min(total, Math.floor((filmGrid.scrollLeft + filmGrid.clientWidth + 1) / step + 0.5));
  prev.disabled = filmGrid.scrollLeft < 1;
  next.disabled = filmGrid.scrollLeft + filmGrid.clientWidth >= filmGrid.scrollWidth - 1;
  const range = first === last ? first : first + "–" + last;
  controls.querySelector(".ranking-position").textContent = range + " / " + total;
}
function moveRanking(direction) {
  filmGrid.scrollBy({
    left: direction * rankingStep(),
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
}
prev.addEventListener("click", () => moveRanking(-1));
next.addEventListener("click", () => moveRanking(1));
filmGrid.addEventListener("scroll", updateRanking, { passive: true });
new ResizeObserver(() => { updateRanking(); scheduleRanking(); }).observe(filmGrid);
filmGrid.addEventListener("keydown", event => {
  if (controls.hidden || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  moveRanking(event.key === "ArrowRight" ? 1 : -1);
});

function renderSelection() {
  const selections = [
    () => tickets.slice(1, 5),
    topRated,
    () => tickets.filter(ticket => score(ticket) === 5 &&
      !favorites.some(({ slug }) => ticket.querySelector("a").pathname.includes("/film/" + slug + "/"))),
    () => tickets.filter(ticket => score(ticket) > 0 && score(ticket) <= 2),
    () => diaryEntries().sort((a, b) => b.dataset.watched.localeCompare(a.dataset.watched)),
  ];
  const all = selections[activeFilter]();
  const showAll = activeFilter === 4;
  searchPanel.hidden = !showAll;
  filmGrid.classList.toggle("full-diary", showAll);
  const query = showAll && normalize(search.value.trim());
  const selection = query
    ? all.filter(ticket => normalize(ticket.querySelector("strong").textContent).includes(query))
    : all;
  searchPanel.querySelector("output").textContent = selection.length + " / " + all.length;
  const cards = selection.map(source => {
    const ticket = source.cloneNode(true);
    ticket.hidden = false;
    if (activeFilter === 1) {
      const badge = document.createElement("span");
      badge.className = "ranking-kind";
      badge.textContent = t("film." + ticket.dataset.kind);
      ticket.querySelector("a").append(badge);
    }
    return decorate(ticket);
  });
  filmGrid.classList.toggle("with-picks", activeFilter === 2);
  if (activeFilter === 2) cards.unshift(...favoriteCards());
  document.querySelector("#film-empty").hidden = !!cards.length;
  controls.hidden = ![1, 2].includes(activeFilter) || !cards.length;
  controls.querySelector("span").hidden = activeFilter === 2;
  controls.classList.toggle("picks-controls", activeFilter === 2);
  filmGrid.classList.toggle("ranked", !controls.hidden);
  if (controls.hidden) filmGrid.removeAttribute("tabindex");
  else filmGrid.tabIndex = 0;
  filmGrid.replaceChildren(...cards);
  filmGrid.scrollLeft = 0;
  updateRanking();
  scheduleRanking();
  filters.forEach((filter, i) => filter.setAttribute("aria-pressed", String(i === activeFilter)));
}

search.addEventListener("input", renderSelection);
filters.forEach((button, index) => {
  button.addEventListener("click", () => {
    activeFilter = index;
    renderFilms();
  });
});

document.querySelector("#cinema").addEventListener("click", (event) => {
  const ticket = event.target.closest("button")?.closest(".ticket");
  if (!ticket) return;
  reviewDialog.querySelector("h3").textContent = ticket.querySelector("strong").textContent;
  reviewDialog.querySelector("p").textContent = ticket.querySelector("template").content.textContent;
  reviewDialog.querySelector("a").href = ticket.querySelector("a").href;
  reviewDialog.showModal();
  scheduleRanking();
  reviewDialog.scrollTop = 0;
});

// Read the feed as data only. Never insert review HTML into the page.
const ticketLayout = tickets[0].cloneNode(true);
function makeTicket(item) {
  const field = (name) => item.getElementsByTagNameNS("*", name)[0]?.textContent.trim() || "";
  const title = field("filmTitle");
  const link = field("link");
  if (!title || !link.startsWith("https://letterboxd.com/vibeplin/film/")) return null;
  const html = document.createElement("template");
  html.innerHTML = field("description");
  const poster = html.content.querySelector("img")?.getAttribute("src") || "";
  html.content.querySelectorAll("br").forEach(br => br.replaceWith("\n"));
  const paragraphs = [...html.content.querySelectorAll("p")].map(p => p.textContent.trim()).filter(Boolean);
  const spoiler = /contains spoilers/i.test(field("title")) || /may contain spoilers/i.test(paragraphs[0]);
  if (spoiler && /may contain spoilers/i.test(paragraphs[0])) paragraphs.shift();
  const text = paragraphs.join("\n\n");
  const rating = Math.min(5, Math.max(0, Number(field("memberRating")) || 0));
  const ticket = buildTicket({ title, link, poster, spoiler, text, rating,
    date: field("watchedDate") || field("pubDate"), year: field("filmYear") });
  ticket.dataset.tv = String(Boolean(field("tvId")));
  return ticket;
}

function buildTicket({ title, link, poster, spoiler, text, rating, date, year }) {
  const ticket = ticketLayout.cloneNode(true);
  const img = ticket.querySelector("img");
  if (/^https:\/\/[a-z0-9-]+\.ltrbxd\.com\//i.test(poster)) img.src = poster;
  else img.remove();
  ticket.dataset.score = rating;
  ticket.dataset.watched = date;
  ticket.querySelector("a").href = link;
  ticket.querySelector("strong").textContent = title;
  ticket.querySelector("small").textContent = year;
  const stars = ticket.querySelector(".stub span");
  stars.setAttribute("aria-label", rating ? rating + "/5" : "—");
  stars.textContent = rating ? "★".repeat(Math.floor(rating)) + (rating % 1 ? "½" : "") : "—";
  const excerpt = ticket.querySelector(".excerpt");
  if (spoiler) excerpt.dataset.i18n = "film.spoiler";
  excerpt.textContent = spoiler ? t("film.spoiler") : text;
  ticket.querySelector("template").content.textContent = text;
  const button = ticket.querySelector("button");
  button.textContent = t("film.read");
  button.hidden = excerpt.hidden = !text;
  return ticket;
}

let lastFeed = "";
let checkedAt = 0;
const interval = 300000;
async function syncDiary() {
  if (document.hidden || Date.now() - checkedAt < interval - 1000) return;
  document.querySelectorAll("#cinema time").forEach(time => {
    time.textContent = relativeDate(time.dateTime);
  });
  checkedAt = Date.now();
  try {
    const response = await fetch("/api/letterboxd", { signal: AbortSignal.timeout(12000) });
    if (!response.ok) return;
    const xml = await response.text();
    if (xml === lastFeed) return;
    const feed = new DOMParser().parseFromString(xml, "application/xml");
    if (feed.querySelector("parsererror")) return;
    const next = [...feed.querySelectorAll("channel > item")].map(makeTicket).filter(Boolean);
    if (!next.length || reviewDialog.open || filmGrid.contains(document.activeElement) || recent.contains(document.activeElement)) return;
    lastFeed = xml;
    for (const ticket of tickets) archive.set(ticket.querySelector("a").href, ticket);
    tickets = next;
    renderFilms();
  } catch {
    // Keep the last usable selection, including the offline HTML on first load.
  }
}
async function loadHistory() {
  try {
    const response = await fetch("./diario.json");
    if (!response.ok) return;
    for (const entry of await response.json()) {
      if (!entry.link.startsWith("https://letterboxd.com/vibeplin/film/")) continue;
      if (!archive.has(entry.link)) archive.set(entry.link, buildTicket(entry));
    }
    renderStats();
    if (activeFilter === 4 || activeFilter === 1) renderSelection();
  } catch {
    // Recent entries are still available from the public RSS feed.
  }
}
renderFilms();
loadHistory();
document.addEventListener("i18n:change", renderFilms);
syncDiary();
setInterval(syncDiary, interval);
document.addEventListener("visibilitychange", syncDiary);
