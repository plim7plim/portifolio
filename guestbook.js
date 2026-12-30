import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyDSfhfv6ZKtkDTJi-bIaFInPQD4tojvKl0",
  authDomain: "portifolioplinio.firebaseapp.com",
  projectId: "portifolioplinio",
  storageBucket: "portifolioplinio.firebasestorage.app",
  messagingSenderId: "971642836528",
  appId: "1:971642836528:web:c4c1f6b2dafb2573ddfff5",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export function initGuestbook(t) {
  const send = document.getElementById("enviar");
  const status = document.getElementById("commentStatus");
  const container = document.getElementById("comentarios");
  let statusKey = "";
  function setStatus(key) {
    statusKey = key;
    status.textContent = key ? t(key) : "";
  }
  document.addEventListener("i18n:change", () => setStatus(statusKey));

  // Sorting locally keeps legacy entries without a timestamp in the wall.
  const comments = collection(db, "comentarios");
  const songs = initSongs(t, comments);
  setStatus("form.loading");
  onSnapshot(
    comments,
    (snapshot) => {
      const entries = snapshot.docs.map((doc) =>
        doc.data({ serverTimestamps: "estimate" }),
      );
      const time = (entry) => entry.data?.toMillis?.() ?? 0;
      entries.sort((a, b) => time(b) - time(a));
      const fragment = document.createDocumentFragment();
      const regular = songs.partition(entries);
      regular.forEach((comment) => {
        const card = document.createElement("div");
        card.className = "comentario";
        const name = document.createElement("h3");
        const message = document.createElement("p");
        name.textContent = comment.nome;
        name.dataset.initial = Array.from(String(comment.nome || "").trim())[0] || "•";
        message.textContent = comment.mensagem;
        card.append(name, message);
        fragment.append(card);
      });
      container.replaceChildren(fragment);
      if (statusKey === "form.loading") setStatus("");
    },
    () => { songs.offline(); setStatus("form.loadError"); },
  );

  send.addEventListener("click", async () => {
    const name = document.getElementById("nome");
    const message = document.getElementById("mensagem");
    if (!name.value.trim() || !message.value.trim()) {
      setStatus("form.fillAll");
      (!name.value.trim() ? name : message).focus();
      return;
    }
    if (name.value.trim().length > 80 || message.value.trim().length > 1200) {
      setStatus("form.tooLong");
      return;
    }
    send.disabled = true;
    setStatus("form.sending");
    try {
      await addDoc(comments, {
        nome: name.value.trim(),
        mensagem: message.value.trim(),
        data: serverTimestamp(),
      });
      name.value = "";
      message.value = "";
      setStatus("form.sent");
    } catch {
      setStatus("form.sendError");
    } finally {
      send.disabled = false;
    }
  });
}

// Keep the existing three-field guestbook format. Only complete song records
// go to the music wall. Everything else stays in the original guestbook.
const prefix = "🎧 Indicação musical\n";
function trackURL(raw) {
  if (!raw) return "";
  try {
    const url = new URL(raw);
    const id = url.pathname.match(/^\/(?:intl-[a-z]{2}\/)?track\/([a-zA-Z0-9]{22})\/?$/)?.[1];
    if (url.origin === "https://open.spotify.com" && id) return "https://open.spotify.com/track/" + id;
  } catch { /* invalid URL */ }
  return null;
}
function parseSong({ nome, mensagem }) {
  if (typeof mensagem !== "string" || !mensagem.startsWith(prefix)) return null;
  const [track, artist, raw, ...extra] = mensagem.slice(prefix.length).split("\n");
  const link = trackURL(raw);
  if (!track?.trim() || !artist?.trim() || extra.length || link === null) return null;
  return { name: nome, track, artist, link };
}
function initSongs(t, comments) {
  const form = document.querySelector("#song-form");
  const button = form.querySelector("button");
  const status = document.querySelector("#song-status");
  const list = document.querySelector("#song-items");
  const empty = document.querySelector("#song-empty");
  let records = [];
  let key = "";
  let saving = false;
  let available = true;
  function notify(value) {
    key = value;
    status.textContent = key ? t(key) : "";
  }
  function render() {
    document.querySelector("#song-count").textContent = records.length;
    empty.hidden = records.length !== 0 || !available;
    list.replaceChildren(...records.map(song => {
      const item = document.createElement("li");
      const info = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = song.track;
      const artist = document.createElement("span");
      artist.textContent = song.artist;
      const author = document.createElement("small");
      author.textContent = "♪ " + song.name;
      const link = document.createElement("a");
      link.href = song.link || "https://open.spotify.com/search/" +
        encodeURIComponent(song.track + " " + song.artist);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = t(song.link ? "rec.listen" : "rec.search") + " ↗";
      info.append(title, artist, author);
      item.append(info, link);
      return item;
    }));
  }
  document.addEventListener("i18n:change", () => { notify(key); render(); });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (saving || !available || button.disabled) return;
    const [name, track, artist, raw] = ["name","track","artist","link"].map(
      field => form.elements.namedItem(field).value.trim()
    );
    if (!name || !track || !artist) return notify("form.fillAll");
    const link = trackURL(raw);
    if (link === null) {
      form.elements.namedItem("link").focus();
      return notify("rec.invalid");
    }
    const norm = text => text.normalize("NFKC").toLowerCase().replace(/\s+/g, " ");
    if (records.some(song => (link && song.link === link) ||
        (norm(track) === norm(song.track) && norm(artist) === norm(song.artist)))) {
      return notify("rec.duplicate");
    }
    saving = button.disabled = true;
    notify("form.sending");
    try {
      await addDoc(comments, {
        nome: name,
        mensagem: prefix + [track, artist, link].filter(Boolean).join("\n"),
        data: serverTimestamp(),
      });
      form.reset();
      notify("rec.sent");
    } catch {
      notify("rec.error");
    } finally {
      saving = false;
      button.disabled = !available;
    }
  });
  return {
    partition(entries) {
      const regular = [];
      records = [];
      for (const entry of entries) {
        const song = parseSong(entry);
        if (song) records.push(song);
        else regular.push(entry);
      }
      button.disabled = saving;
      render();
      return regular;
    },
    offline() {
      available = false;
      empty.hidden = button.disabled = true;
      notify("rec.offline");
    },
  };
}
