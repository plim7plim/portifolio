(function playEntrance() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || (location.hash && location.hash !== '#home')) return;

  const intro = document.createElement('div');
  intro.className = 'court-entrance is-preparing';
  intro.setAttribute('aria-label', 'Abertura do portfólio — Oikawa');
  intro.innerHTML = `
    <div class="court-entrance__photos" aria-hidden="true"></div>
    <div class="court-entrance__lines" aria-hidden="true"></div>
    <div class="court-entrance__identity" aria-hidden="true">
      <span>青葉城西 / AOBA JOHSAI</span>
      <strong>1</strong>
      <span>OIKAWA TŌRU</span>
    </div>
    <div class="court-entrance__serve" aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="47" fill="#fcfffb"/>
        <g stroke="#103e48" stroke-width="2.4" fill="none" stroke-linejoin="round">
          <circle cx="50" cy="50" r="46"/>
          <g id="entrance-ball-panel">
            <path d="M50 50 Q36 25 54 4 Q65 5 75 11 Q53 22 50 50Z" fill="#58d6cb"/>
            <path d="M50 50 Q55 20 75 11 Q84 17 90 27 Q68 27 50 50Z"/>
          </g>
          <use href="#entrance-ball-panel" transform="rotate(120 50 50)"/>
          <use href="#entrance-ball-panel" transform="rotate(240 50 50)"/>
        </g>
      </svg>
    </div>
    <div class="court-entrance__caption" aria-hidden="true">
      <span>PRÓXIMO SAQUE</span><strong>Plínio Peixoto</strong><span>DESENVOLVEDOR FULL STACK</span>
    </div>`;

  const photos = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 26, 27, 28, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52];
  const collage = intro.querySelector('.court-entrance__photos');
  const mobile = matchMedia('(max-width: 600px)').matches;
  const columns = mobile ? 8 : 7;
  const square = (innerWidth - 28) / columns;
  const photoCount = mobile
    ? columns * Math.ceil((Math.max(innerHeight, screen.height) + 100) / (square + 4))
    : photos.length;
  const readyImages = [];
  Array.from({length: photoCount}, (_, index) => photos[index % photos.length]).forEach((photo, index) => {
    const image = new Image();
    readyImages.push(new Promise(resolve => {
      image.onload = () => { image.classList.add('is-ready'); resolve(); };
      image.onerror = () => { image.style.visibility = 'hidden'; resolve(); };
    }));
    image.alt = '';
    image.loading = 'eager';
    image.decoding = 'async';
    image.style.setProperty('--photo-delay', `${(index % columns) * 85 + Math.floor(index / columns) * 30 + 80}ms`);
    image.style.setProperty('--photo-tilt', `${(index * 7 % 13) - 6}deg`);
    collage.append(image);
    image.src = `assets/oikawa/entrance/${photo}.jpg`;
  });

  let timeout;
  let finished = false;
  function finish(replay = false) {
    if (finished) return;
    finished = true;
    clearTimeout(timeout);
    intro.remove();
    document.removeEventListener('keydown', onKey);
    reduced.removeEventListener('change', finish);
    if (replay === true && !reduced.matches &&
        ['127.0.0.1', 'localhost'].includes(location.hostname) &&
        new URLSearchParams(location.search).get('abertura') === 'loop') {
      setTimeout(playEntrance, 350);
    }
  }
  function onKey(event) {
    if (event.key === 'Escape' || event.key === 'Tab') finish();
  }
  intro.addEventListener('animationend', event => {
    if (event.target === intro) finish(true);
  });
  document.addEventListener('keydown', onKey);
  reduced.addEventListener('change', finish);
  document.body.prepend(intro);
  // Keep the page available even if animation events are interrupted.
  // Start the reveal after the small pictures are decoded, including on a cold visit.
  Promise.race([
    Promise.all(readyImages),
    new Promise(resolve => setTimeout(resolve, 1500)),
  ]).then(() => {
    if (finished) return;
    intro.classList.remove('is-preparing');
    timeout = setTimeout(() => finish(true), 3600);
  });
})();
