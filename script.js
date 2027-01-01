import { initPreviewMotion } from "./preview-motion.js";
import { initProjectGalleries } from "./project-gallery.js?v=autoplay1";
import { initI18n, t } from "./i18n.js?v=vinyl2";

initI18n();
initProjectGalleries(t);
initPreviewMotion();

// Keep every destination accessible without a persistent multi-row mobile header.
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const mobileMenu = document.getElementById('menu');
function closeMobileMenu() {
  mobileMenuToggle.setAttribute('aria-expanded', 'false');
  document.querySelector('header').classList.remove('menu-open');
}
mobileMenuToggle.addEventListener('click', () => {
  const open = mobileMenuToggle.getAttribute('aria-expanded') !== 'true';
  mobileMenuToggle.setAttribute('aria-expanded', String(open));
  document.querySelector('header').classList.toggle('menu-open', open);
});
mobileMenu.addEventListener('click', event => {
  if (event.target.closest('a')) closeMobileMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileMenuToggle.getAttribute('aria-expanded') === 'true') {
    closeMobileMenu();
    mobileMenuToggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('header')) closeMobileMenu();
});

const certificateSearch = document.getElementById("cyber-search");
const certificateResults = document.getElementById("cyber-results");
const certificateEmpty = document.getElementById("cyber-empty");
const certificateGroups = document.querySelectorAll("#course-dio-cybersecurity .cyber-group");
const certificateItems = [...document.querySelectorAll(".cyber-group .cyber-certificates > li")];
const normalizeCertificateText = (text) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

certificateSearch.parentElement.hidden = false;
certificateSearch.addEventListener("input", () => {
  const query = normalizeCertificateText(certificateSearch.value.trim());
  const matches = query
    ? certificateItems.filter((item) => normalizeCertificateText(item.textContent).includes(query))
    : [];

  certificateGroups.forEach((group) => { group.hidden = Boolean(query); });
  certificateResults.replaceChildren(...matches.map((item) => item.cloneNode(true)));
  certificateResults.hidden = matches.length === 0;
  certificateEmpty.hidden = !query || matches.length > 0;
});

const button = document.getElementById("themeButton");
const iconSun = document.getElementById("iconSun");
const iconMoon = document.getElementById("iconMoon");

try {
  document.body.classList.toggle(
    "light",
    localStorage.getItem("portfolio-theme") !== "dark",
  );
} catch {}
iconSun.setAttribute("aria-hidden", document.body.classList.contains("light"));
iconMoon.setAttribute(
  "aria-hidden",
  !document.body.classList.contains("light"),
);

button.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  iconSun.setAttribute("aria-hidden", isLight);
  iconMoon.setAttribute("aria-hidden", !isLight);
  try {
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  } catch {}
});

// Keep anchor targets below the visible header, including wrapped translations.
const header = document.querySelector("header");
new ResizeObserver(() => {
  document.documentElement.style.setProperty(
    "--header-height",
    header.getBoundingClientRect().height + "px",
  );
}).observe(header);

// The visitor wall is always visible and loads with the page.
import("./guestbook.js?v=public1")
  .then(({ initGuestbook }) => initGuestbook(t))
  .catch(() => {
    document.getElementById("song-status").textContent = t("rec.offline");
    document.getElementById("commentStatus").textContent = t("form.loadError");
  });

const revealGroups = [
  ".about-text",
  ".about-card",
  "section > h2",
  ".timeline-item",
  ".project-card",
  ".course-card",
  ".social-card",
  ".comment-form",
  ".skills-list li",
  ".project-route",
  ".bootcamp-section > h3",
];

revealGroups.forEach((selector) => {
  document.querySelectorAll(selector).forEach((el, index) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(index % 3) * 0.06}s`;
  });
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0, rootMargin: "0px 0px -32px 0px" },
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

// Keep long descriptions available without making every project card oversized.
const descriptionControls = [];
document
  .querySelectorAll(".project-card .project-info > p:not(.project-kind)")
  .forEach((description, index) => {
    description.classList.add("is-collapsible");
    description.id = `project-description-${index}`;
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "description-toggle";
    toggle.setAttribute("aria-controls", description.id);
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute('aria-haspopup', 'dialog');
    toggle.addEventListener("click", () => {
      const fullDescription = description.cloneNode(true);
      fullDescription.removeAttribute('id');
      fullDescription.classList.remove('is-collapsible');
      openProjectDialog(description.closest('.project-card'), [fullDescription], toggle);
    });
    description.after(toggle);
    descriptionControls.push({ description, toggle });
  });
function refreshDescriptionControls() {
  descriptionControls.forEach(({ description, toggle }) => {
    const expanded = description.classList.contains("is-expanded");
    toggle.hidden =
      !expanded && description.scrollHeight <= description.clientHeight + 1;
    toggle.textContent = t(expanded ? "design.less" : "design.more");
  });
}
document
  .querySelectorAll(".projects-grid")
  .forEach((grid) =>
    new ResizeObserver(refreshDescriptionControls).observe(grid),
  );
document
  .querySelectorAll(".other-projects")
  .forEach((details) =>
    details.addEventListener("toggle", refreshDescriptionControls),
  );
document.addEventListener("i18n:change", refreshDescriptionControls);
document.fonts.ready.then(refreshDescriptionControls);

// Mark the section currently being read, while preserving native anchor navigation.
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll("#menu a").forEach((link) => {
        if (link.hash === `#${entry.target.id}`)
          link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-10% 0px -65% 0px", threshold: 0 },
);
document
  .querySelectorAll("main > section[id]")
  .forEach((section) => navObserver.observe(section));

// Reveal a project before native anchor navigation scrolls to it.
document.querySelectorAll('.project-route a').forEach((link) => {
  link.addEventListener('click', () => {
    const project = document.getElementById(link.hash.slice(1));
    const disclosure = project?.closest('details');
    if (disclosure) disclosure.open = true;
  });
});
const portrait = document.querySelector('.hero-image');
const modeButton = document.querySelector('.oikawa-label');
modeButton.addEventListener('click', () => portrait.click());
const oikawaParty = document.querySelector('.oikawa-party');
let oikawaRevealed = false;
const oikawaReducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function updateOikawaAnimations() {
  document.querySelectorAll('.oikawa-scatter img[data-animated]').forEach((image) => {
    image.src = oikawaReducedMotion.matches ? image.dataset.still : image.dataset.animated;
  });
}
oikawaReducedMotion.addEventListener('change', updateOikawaAnimations);

const oikawaEntranceObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('photo-visible');
    observer.unobserve(entry.target);
  });
}, { rootMargin: '80px', threshold: 0 });


function updatePortraitLabel() {
  modeButton.setAttribute('aria-pressed', String(oikawaRevealed));
  portrait.setAttribute('aria-label', t(oikawaRevealed ? 'oikawa.more' : 'oikawa.show'));
}
portrait.addEventListener('click', () => {
  if (oikawaRevealed) {
    closeOikawaPhotos();
    return;
  }
  oikawaRevealed = true;
  portrait.classList.add('oikawa-revealed');
  portrait.setAttribute('aria-pressed', 'true');
  updatePortraitLabel();
  document.body.classList.add('oikawa-scattered');
  if (!document.querySelector('.oikawa-scatter')) {
    const available = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 26, 27, 28, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52];
    const photoOrder = available.map((id) => ({ id, order: Math.random() }))
      .sort((a, b) => a.order - b.order).map(({ id }) => id);
    const sections = [...document.querySelectorAll('main > section')];
    let photoIndex = 0;
    sections.forEach((section, sectionIndex) => {
      const baseline = Math.floor(available.length / sections.length)
        + (sectionIndex < available.length % sections.length ? 1 : 0);
      // Long sections also need photos throughout their height, especially on mobile.
      const pictureCount = Math.max(baseline, Math.ceil(section.scrollHeight / 240));
      const scatter = document.createElement('div');
      scatter.className = 'oikawa-scatter';
      scatter.setAttribute('aria-hidden', 'true');
      const pictures = Array.from({ length: pictureCount }, (_, index) => {
        const image = document.createElement('img');
        const photo = photoOrder[photoIndex++ % photoOrder.length];
        image.addEventListener('load', () => image.classList.add('photo-ready'), { once: true });
        const stillSource = 'assets/oikawa/' + photo + '.webp';
        const animatedPhoto = [41, 42, 43, 49, 50, 51, 52].includes(photo);
        if (animatedPhoto) {
          image.dataset.still = stillSource;
          image.dataset.animated = 'assets/oikawa/' + photo + '-animated.webp';
        }
        image.src = image.dataset.animated && !oikawaReducedMotion.matches
          ? image.dataset.animated : stillSource;
        const mangaPage = (photo >= 10 && photo <= 22) || photo === 26 || photo === 27 || (photo >= 36 && photo <= 40) || photo === 46;
        image.dataset.format = mangaPage ? 'manga' : 'portrait';
        image.alt = '';
        image.decoding = 'async';
        image.loading = 'lazy';
        image.style.setProperty('--photo-angle', (Math.random() * 26 - 13).toFixed(1) + 'deg');
        image.dataset.side = index % 2 ? 'right' : 'left';
        image.style.setProperty('--photo-edge', Math.round(4 + Math.random() * 12) + 'px');
        image.style.setProperty('--photo-top', (8 + index * (78 / Math.max(1, pictureCount - 1)) + Math.random() * 5).toFixed(1) + '%');
        image.style.setProperty('--photo-delay', index % 3 * 65 + 'ms');
        image.style.setProperty('--photo-duration', Math.round(700 + Math.random() * 180) + 'ms');
        image.style.setProperty('--photo-size', Math.round((animatedPhoto ? 165 : mangaPage ? 210 : 120) + Math.random() * 35) + 'px');
        image.dataset.shape = ['soft', 'portrait', 'arch'][Math.floor(Math.random() * 3)];
        scatter.append(image);
      });
      section.append(scatter);
      scatter.querySelectorAll('img').forEach((image) => oikawaEntranceObserver.observe(image));
    });
  }
  oikawaParty.hidden = false;
});
function closeOikawaPhotos() {
  oikawaEntranceObserver.disconnect();
  document.body.classList.remove("oikawa-scattered");
  oikawaParty.hidden = true;
  document.querySelectorAll('.oikawa-scatter').forEach((scatter) => scatter.remove());
  oikawaRevealed = false;
  portrait.classList.remove('oikawa-revealed');
  portrait.setAttribute('aria-pressed', 'false');
  updatePortraitLabel();
  portrait.focus({ preventScroll: true });
}
oikawaParty.querySelector('.oikawa-close').addEventListener('click', closeOikawaPhotos);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !oikawaParty.hidden) closeOikawaPhotos();
});
document.addEventListener('i18n:change', updatePortraitLabel);


// Keep implementation details accessible without stretching neighboring cards.
const implementationDialog = document.createElement('dialog');
implementationDialog.className = 'implementation-dialog';
implementationDialog.setAttribute('aria-labelledby', 'implementation-title');
document.body.append(implementationDialog);
let implementationTrigger;
document.querySelectorAll('.project-card > .case-study').forEach((details) => {
  const summary = details.querySelector('summary');
  summary.setAttribute('aria-haspopup', 'dialog');
  summary.addEventListener('click', (event) => {
    event.preventDefault();
    const content = [...details.children].filter((child) => child !== summary)
      .map((child) => child.cloneNode(true));
    openProjectDialog(details.closest('.project-card'), content, summary);
  });
});
function openProjectDialog(card, content, trigger) {
  implementationTrigger = trigger;
  const header = document.createElement('header');
  const title = document.createElement('h2');
  title.id = 'implementation-title';
  title.textContent = card.querySelector('h3').textContent.trim();
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', t('project.closeDetails'));
  close.addEventListener('click', () => implementationDialog.close());
  header.append(title, close);
  implementationDialog.replaceChildren(header, ...content);
  implementationDialog.showModal();
}
implementationDialog.addEventListener('click', (event) => {
  if (event.target !== implementationDialog) return;
  const rect = implementationDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right
      || event.clientY < rect.top || event.clientY > rect.bottom) implementationDialog.close();
});
implementationDialog.addEventListener('close', () => implementationTrigger?.focus({ preventScroll: true }));

import("./cinema.js?v=public1");

import("./spotify.js?v=autoplay1");
