try {
  document.body.classList.toggle('light', localStorage.getItem('portfolio-theme') !== 'dark');
} catch { document.body.classList.add('light'); }

const status = document.getElementById('catalog-status');
const collator = new Intl.Collator('pt-BR', { sensitivity: 'base' });
const dateFormatter = new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' });
const numberFormatter = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });
const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value || '') && !Number.isNaN(Date.parse(value));
const groupBy = (items, key) => {
  const groups = new Map();
  for (const item of items) {
    const label = key(item);
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push(item);
  }
  return [...groups].sort(([a], [b]) => collator.compare(a, b));
};
const element = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
};

function certificateRow(certificate) {
  const row = element('li', undefined, 'certificate-row');
  if (certificate.preview) {
    row.classList.add('has-preview');
    const preview = element(certificate.url ? 'a' : 'span', undefined, 'certificate-thumbnail');
    if (certificate.url) {
      preview.href = certificate.url;
      preview.target = '_blank';
      preview.rel = 'noopener noreferrer';
      preview.setAttribute('aria-label', 'Abrir certificado: ' + certificate.title);
    }
    const image = element('img');
    image.src = certificate.preview;
    image.alt = certificate.url ? '' : 'Prévia de ' + certificate.title;
    image.width = 80;
    image.height = 56;
    image.loading = 'lazy';
    image.decoding = 'async';
    preview.append(image);
    row.append(preview);
  }
  row.append(element('span', certificate.title, 'certificate-name'));
  row.append(element('span', certificate.issuer, 'certificate-issuer'));
  const date = element(validDate(certificate.date) ? 'time' : 'span', validDate(certificate.date) ? dateFormatter.format(new Date(certificate.date)) : '—', 'certificate-date');
  if (validDate(certificate.date)) date.dateTime = certificate.date;
  else date.setAttribute('aria-label', 'Data não informada');
  row.append(date);
  if (certificate.url) {
    const link = element('a', 'Credencial', 'certificate-link');
    link.href = certificate.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'Ver credencial: ' + certificate.title);
    row.append(link);
  }
  return row;
}

function barChart(title, values, note, unit = '') {
  const figure = element('figure');
  figure.append(element('figcaption', title));
  const list = element('ul', undefined, 'chart-bars');
  const max = Math.max(...values.map(([, value]) => value), 1);
  for (const [label, value] of values) {
    const row = element('li');
    row.append(element('span', label), element('span', numberFormatter.format(value) + unit));
    const track = element('span', undefined, 'chart-track');
    track.setAttribute('aria-hidden', 'true');
    const fill = element('span', undefined, 'chart-fill');
    fill.style.setProperty('--value', `${value / max * 100}%`);
    track.append(fill);
    row.append(track);
    list.append(row);
  }
  figure.append(list);
  if (note) figure.append(element('p', note, 'chart-note'));
  document.getElementById('certificate-charts').append(figure);
}

function pieChart(title, values) {
  const figure = element('figure');
  figure.append(element('figcaption', title));
  const layout = element('div', undefined, 'pie-layout');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 200 200');
  svg.setAttribute('class', 'pie-chart');
  svg.setAttribute('aria-hidden', 'true');
  const total = values.reduce((sum, [, value]) => sum + value, 0);
  const colors = ['#28656a', '#528984', '#7aaba1', '#a0c8b9', '#315361', '#647f90', '#939ea7', '#756b58', '#aa9874', '#596c52'];
  const legend = element('ul', undefined, 'pie-legend');
  let angle = -Math.PI / 2;
  values.forEach(([label, value], index) => {
    const end = angle + value / total * Math.PI * 2;
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', `M100 100 L${100 + 96 * Math.cos(angle)} ${100 + 96 * Math.sin(angle)} A96 96 0 ${end - angle > Math.PI ? 1 : 0} 1 ${100 + 96 * Math.cos(end)} ${100 + 96 * Math.sin(end)} Z`);
    path.setAttribute('fill', colors[index % colors.length]);
    path.setAttribute('stroke', 'var(--background)');
    path.setAttribute('stroke-width', '1.5');
    svg.append(path);
    angle = end;
    const row = element('li');
    const swatch = element('span', undefined, 'pie-swatch');
    swatch.style.backgroundColor = colors[index % colors.length];
    swatch.setAttribute('aria-hidden', 'true');
    row.append(swatch, element('span', label), element('span', `${value} · ${numberFormatter.format(value / total * 100)}%`));
    legend.append(row);
  });
  layout.append(svg, legend);
  figure.append(layout);
  document.getElementById('certificate-charts').append(figure);
}

try {
  const response = await fetch('certificados-data.json', { cache: 'no-store' });
  if (!response.ok) throw new Error('Falha no carregamento');
  const certificates = await response.json();
  const areas = groupBy(certificates, item => item.theme || 'Outras áreas');
  for (const [area, items] of areas) {
    const section = element('details', undefined, 'area');
    const summary = element('summary');
    const heading = element('h2', area);
    heading.append(element('span', `${items.length} ${items.length === 1 ? 'certificado' : 'certificados'}`, 'area-count'));
    const list = element('ul', undefined, 'certificate-list');
    items.sort((a, b) => (validDate(b.date) ? b.date : '').localeCompare(validDate(a.date) ? a.date : '') || collator.compare(a.title, b.title));
    list.append(...items.map(certificateRow));
    summary.append(heading);
    section.append(summary, list);
    document.getElementById('certificate-areas').append(section);
  }
  pieChart('Certificados por área', areas.map(([area, items]) => [area, items.length]));
  pieChart('Distribuição por instituição', groupBy(certificates, item => item.issuer).map(([issuer, items]) => [issuer, items.length]).sort((a, b) => b[1] - a[1]));
  const dated = certificates.filter(item => validDate(item.date));
  const years = groupBy(dated, item => item.date.slice(0, 4));
  let cumulative = 0;
  barChart('Evolução acumulada por ano', years.map(([year, items]) => [year, cumulative += items.length]), `${dated.length} certificados com data; ${certificates.length - dated.length} sem data não entram neste gráfico.`);
  const withHours = certificates.filter(item => Number.isFinite(item.hours) && item.hours > 0);
  if (withHours.length) {
    barChart('Carga horária por área', groupBy(withHours, item => item.theme || 'Outras áreas').map(([area, items]) => [area, items.reduce((sum, item) => sum + item.hours, 0)]), `Soma das horas declaradas em ${withHours.length} registros. Formações e módulos podem ter conteúdo em comum.`, ' h');
  }
  document.querySelector('.charts-section').hidden = false;
  status.hidden = true;
} catch {
  status.textContent = 'Não foi possível carregar os certificados. Atualize a página para tentar novamente.';
}
