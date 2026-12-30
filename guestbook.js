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
      entries.forEach((comment) => {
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
    () => setStatus("form.loadError"),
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
