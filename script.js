const $ = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const fmt = d => (d ? d.replace('-', '.') : 'present');
const range = (a, b) => (a === b ? a : `${fmt(a)} – ${fmt(b)}`);
const link = (label, url, target) => {
  const a = $('a', '', label);
  a.href = url;
  if (target) { a.target = '_blank'; a.rel = 'noopener'; }
  return a;
};

const card = (title, ...children) => {
  const c = $('section', 'card');
  c.append($('h3', '', title), ...children);
  return c;
};

const groups = items => {
  const box = $('div');
  items.forEach(g => {
    const grp = $('div', 'group');
    grp.append($('div', 'group-title', g.name));
    g.keywords.forEach(k => grp.append($('div', '', k)));
    box.append(grp);
  });
  return box;
};

const bullets = list => {
  const ul = $('ul');
  list.forEach(b => {
    const li = $('li');
    if (typeof b === 'string') li.textContent = b;
    else {
      li.append(b.text);
      const sub = $('ul');
      b.items.forEach(i => sub.append($('li', '', i)));
      li.append(sub);
    }
    ul.append(li);
  });
  return ul;
};

const kv = obj => {
  const dl = $('dl', 'basics kv');
  Object.entries(obj).forEach(([k, v]) => dl.append($('dt', '', k), $('dd', '', v)));
  return dl;
};

const entries = rows => {
  const box = $('div');
  rows.forEach(r => {
    const e = $('div', 'entry');
    const left = $('div');
    left.append($('div', 'date', r.dates));
    if (r.place) left.append($('div', 'place', r.place));
    const right = $('div');
    r.lines.forEach((line, i) => right.append($('h6', i === 0 ? '' : 'sub', line)));
    if (r.details) right.append(kv(r.details));
    if (r.text) right.append($('p', '', r.text));
    if (r.bullets && r.bullets.length) right.append(bullets(r.bullets));
    if (r.links && r.links.length) {
      const p = $('p', 'links');
      r.links.forEach((l, i) => { if (i) p.append(' | '); p.append(link(l.label, l.url, true)); });
      right.append(p);
    }
    e.append(left, right);
    box.append(e);
  });
  return box;
};

const basicsList = b => {
  const dl = $('dl', 'basics');
  const row = (label, value, url) => {
    const dd = $('dd');
    if (url) dd.append(link(value, url)); else dd.textContent = value;
    dl.append($('dt', '', label), dd);
  };
  row('Name', b.name);
  row('Email', b.email, `mailto:${b.email}`);
  row('Location', b.location.address);
  row('Profile', b.label);
  const dd = $('dd');
  b.summary.split('\n\n').forEach(t => dd.append($('p', '', t)));
  dl.append($('dt', '', 'Summary'), dd);
  return dl;
};

const honourRow = a => ({ dates: a.date, lines: [a.title, a.awarder], bullets: a.highlights, links: a.links });

const pages = [['cv', 'index.html'], ['publications', 'publications.html'], ['conferences', 'conferences.html'], ['teaching', 'teaching.html']];
const intro = {
  cv: 'Structured version of my CV. You can download the full PDF version by clicking on the button above.',
  publications: 'Scientific publications and research dissemination, in reversed chronological order.',
  conferences: 'Conference presentations.',
  teaching: 'Teaching experience.'
};

const renderers = {
  cv: cv => [
    card('Basics', basicsList(cv.basics)),
    card('Languages', groups(cv.languages.map(l => ({ name: l.language, keywords: [l.fluency] })))),
    card('Education', entries(cv.education.map(e => ({
      dates: range(e.startDate, e.endDate),
      lines: [e.studyType, e.institution, e.ranking, e.area].filter(Boolean), bullets: e.courses
    })))),
    card('Professional experience', entries(cv.work.map(w => ({
      dates: range(w.startDate, w.endDate), place: w.location,
      lines: [w.position, w.name], text: w.summary, bullets: w.highlights
    })))),
    card('Skills', groups(cv.skills)),
    card('Honours, awards & scholarships', entries(cv.awards.map(honourRow))),
    card('Interests', groups(cv.interests))
  ],
  publications: cv => {
    const ol = $('ol');
    cv.publications.forEach(p => {
      const li = $('li');
      const year = p.releaseDate === 'in press' ? 'in press' : p.releaseDate.slice(0, 4);
      li.append(`Khalikov, K. (${year}). “${p.name}.” ${p.publisher}.`);
      if (p.url) li.append(' ', link(p.url.replace('https://', ''), p.url, true));
      ol.append(li);
    });
    const ids = $('dl', 'basics ids');
    cv.identifiers.forEach(i => {
      const dd = $('dd');
      if (i.url) dd.append(link(i.value, i.url, true)); else dd.textContent = i.value;
      ids.append($('dt', '', i.label), dd);
    });
    return [
      card('Publications', ol),
      card('Research dissemination & media coverage', entries(cv.dissemination.map(honourRow))),
      card('Author identifiers', ids)
    ];
  },
  conferences: cv => {
    const ol = $('ol');
    cv.talks.forEach(t => ol.append($('li', '', `Khalikov, K. (${t.year}). “${t.name}.” ${t.event}.`)));
    return [card('Conference presentations', ol)];
  },
  teaching: cv => [card('Teaching experience', entries(cv.teaching.map(t => ({
    dates: range(t.startDate, t.endDate),
    lines: t.organization ? [t.position, t.organization] : [t.position],
    details: t.details, text: t.summary
  }))))]
};

const current = document.body.dataset.page;
document.title = `${current} | Kirill Khalikov`;

const bar = document.getElementById('navbar');
const brand = $('a', 'brand');
brand.href = 'index.html';
brand.append($('b', '', 'Kirill'), ' Khalikov');
const menu = $('div', 'menu');
pages.forEach(([name, href]) => {
  const a = $('a', name === current ? 'link active' : 'link', name);
  a.href = href;
  menu.append(a);
});
bar.append(brand, menu);

const title = document.getElementById('title');
title.append(current);
if (current === 'cv') {
  const pdf = $('a', 'pdf', 'PDF');
  pdf.href = 'cv.pdf';
  pdf.title = 'Download PDF';
  title.append(' ', pdf);
}
document.getElementById('desc').textContent = intro[current];

fetch('resume.json')
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(cv => {
    const root = document.getElementById('cv');
    root.textContent = '';
    root.append(...renderers[current](cv));
  })
  .catch(() => {
    document.getElementById('cv').textContent =
      'Could not load resume.json. On GitHub Pages this works as is; locally, run "python3 -m http.server" in this folder and open http://localhost:8000.';
  });
