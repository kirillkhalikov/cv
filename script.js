const $ = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const fmt = d => (d ? d.replace('-', '.') : 'present');
const range = (a, b) => (a === b ? a : `${fmt(a)} – ${fmt(b)}`);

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

const entries = rows => {
  const box = $('div');
  rows.forEach(r => {
    const e = $('div', 'entry');
    const left = $('div');
    left.append($('div', 'date', r.dates));
    if (r.place) left.append($('div', 'place', r.place));
    const right = $('div');
    r.lines.forEach((line, i) => right.append($('h6', i === 0 ? '' : 'sub', line)));
    if (r.text) right.append($('p', '', r.text));
    if (r.bullets && r.bullets.length) {
      const ul = $('ul');
      r.bullets.forEach(b => ul.append($('li', '', b)));
      right.append(ul);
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
    if (url) {
      const a = $('a', '', value);
      a.href = url;
      dd.append(a);
    } else dd.textContent = value;
    dl.append($('dt', '', label), dd);
  };
  row('Name', b.name);
  row('Email', b.email, `mailto:${b.email}`);
  row('Location', b.location.address);
  row('Profile', b.label);
  (b.profiles || []).forEach(p => row(p.network, p.username, p.url));
  row('Summary', b.summary);
  return dl;
};

const render = cv => {
  const root = document.getElementById('cv');
  root.textContent = '';

  root.append(card('Basics', basicsList(cv.basics)));
  root.append(card('Interests', groups(cv.interests)));
  root.append(card('Professional experience', entries(cv.work.map(w => ({
    dates: range(w.startDate, w.endDate), place: w.location,
    lines: [w.position, w.name], text: w.summary, bullets: w.highlights
  })))));
  root.append(card('Education', entries(cv.education.map(e => ({
    dates: range(e.startDate, e.endDate),
    lines: [e.studyType, e.institution, e.area], bullets: e.courses
  })))));
  root.append(card('Research projects', entries(cv.projects.map(p => ({
    dates: range(p.startDate, p.endDate),
    lines: [p.name, p.entity], text: p.description, bullets: p.highlights
  })))));
  root.append(card('Skills', groups(cv.skills)));

  const pubs = $('ol');
  cv.publications.forEach(p => {
    const li = $('li');
    const year = p.releaseDate === 'in press' ? 'in press' : p.releaseDate.slice(0, 4);
    li.append(`Khalikov, K. (${year}). “${p.name}.” ${p.publisher}.`);
    if (p.url) {
      li.append(' ');
      const a = $('a', '', p.url.replace('https://', ''));
      a.href = p.url;
      li.append(a);
    }
    pubs.append(li);
  });
  root.append(card('Publications', pubs));

  const talks = $('ol');
  cv.talks.forEach(t => talks.append($('li', '', `Khalikov, K. (${t.year}). “${t.name}.” ${t.event}.`)));
  root.append(card('Conference presentations', talks));

  root.append(card('Teaching experience', entries(cv.teaching.map(t => ({
    dates: range(t.startDate, t.endDate),
    lines: [t.position, t.organization], text: t.summary
  })))));
  root.append(card('Languages', groups(cv.languages.map(l => ({ name: l.language, keywords: [l.fluency] })))));
};

fetch('resume.json')
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(render)
  .catch(() => {
    document.getElementById('cv').textContent =
      'Could not load resume.json. On GitHub Pages this works as is; locally, run "python3 -m http.server" in this folder and open http://localhost:8000.';
  });
