import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { domain, email, guidesOnline, release } from './src/site.mjs';
import de from './src/copy.de.mjs';
import en from './src/copy.en.mjs';
import { guide } from './src/guide.mjs';

const root = new URL('./dist/', import.meta.url);
// The programs are not in the repository. stage-downloads.mjs puts them into downloads/ and lists them here.
const downloads = JSON.parse(readFileSync(new URL('./src/downloads.json', import.meta.url), 'utf8'));
const paths = { home: '', press: 'press/', lite: 'desktop-lite/' };
const url = (c, page) => c.base + (paths[page] ?? c.legal[page].path);
// The guides exist in English only. German pages link to them and say so.
const guides = Object.fromEntries(['press', 'lite'].filter((key) => guidesOnline[key]).map((key) => [key, guide(key, `${url(en, key)}guide/`)]));
const english = (c) => (c === en ? '' : ' hreflang="en"');
const esc = (s) => s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
const list = (items, cls = '') => `<ul${cls && ` class="${cls}"`}>${items.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`;
const rows = (items, cls) => `<dl class="${cls}">${items.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>`;
const mark = '<svg class="mark" viewBox="0 0 40 40" aria-hidden="true"><g transform="rotate(-12 20 20)"><rect x="4" y="4" width="15" height="15" rx="2.5"/><rect class="soft" x="21" y="4" width="15" height="15" rx="2.5"/><rect x="4" y="21" width="15" height="15" rx="2.5"/><rect x="21" y="21" width="15" height="15" rx="2.5"/></g></svg>';

// Every picture exists as NAME-1600.webp and NAME-800.webp. WebP stores its size in the header.
function size(file) {
  const b = readFileSync(new URL('./public/assets/img/' + file, import.meta.url));
  const kind = b.toString('latin1', 12, 16);
  if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (kind === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  const n = b.readUInt32LE(21);
  return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1];
}
function img(name, alt, sizes, eager = false) {
  const [w, h] = size(`${name}-1600.webp`);
  const src = (n) => `/assets/img/${name}-${n}.webp`;
  return `<img src="${src(1600)}" srcset="${src(800)} 800w, ${src(1600)} 1600w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
}
// Desktop Lite is shown in the language of the page. Press has no German admin yet.
const shot = (c, name) => (name.startsWith('lite-') ? `${name}-${c.lang}` : name);

const action = (c, product, href, label) => {
  const link = `<a class="button${release[product] ? ' second' : ''}" href="${href}">${esc(label)}</a>`;
  return release[product]
    ? `<p class="actions"><a class="button" href="${release[product]}">${c.ui.download}</a>${link}</p>`
    : `<p class="actions">${link}<span>${c.ui.pending}</span></p>`;
};

function home(c) {
  const h = c.home;
  const panel = (key, picture) => `<section class="panel ${key}" aria-labelledby="${key}-title">
      <div><h2 id="${key}-title">${h[key].h}</h2><p>${esc(h[key].p)}</p><a class="button" href="${url(c, key)}">${esc(h[key].cta)}</a></div>
      <a class="peek" href="${url(c, key)}" tabindex="-1" aria-hidden="true">${img(shot(c, picture), '', '(min-width: 900px) 50vw, 100vw', true)}</a>
    </section>`;
  return `<div class="intro wrap"><h1>${esc(h.h1)}</h1><p class="lead">${esc(h.lead)}</p></div>
    <div class="panels">${panel('press', 'press-editor')}${panel('lite', 'lite-home')}</div>
    <section class="wrap split"><h2>${esc(h.commonTitle)}</h2>${rows(h.common, 'facts')}</section>
    <section class="wrap split"><div><h2>${esc(Object.keys(guides).length > 1 ? h.guidesTitle : c.lite.guideTitle)}</h2><p class="text">${esc(h.guidesText)}</p></div>
      <ul class="plain guides">${Object.keys(guides).map((k) => `<li><a href="${guides[k].base}"${english(c)}>${esc(c.ui.guides[k])}</a><p>${esc(h.guides[k])}</p></li>`).join('')}</ul></section>
    <section class="tint"><div class="wrap"><h2>${esc(h.statusTitle)}</h2><p class="text">${esc(h.statusLead)}</p>
      <div class="scroll" tabindex="0" role="region" aria-label="${esc(h.statusTitle)}"><table><thead><tr>${h.statusCols.map((s) => (s ? `<th scope="col">${s}</th>` : '<td></td>')).join('')}</tr></thead>
      <tbody>${h.status.map(([t, ...v]) => `<tr><th scope="row">${t}</th>${v.map((s) => `<td>${esc(s)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    </div></section>`;
}

const hero = (c, key, picture, href) => {
  const p = c[key];
  return `<div class="hero"><div class="wrap"><h1>${esc(p.h1)}</h1>
      <div class="hero-text"><p class="lead">${esc(p.lead)}</p><div>${action(c, key, href, p.cta)}<p class="small">${esc(p.facts)}</p></div></div></div>
      <div class="wrap stage">${img(shot(c, picture), p.heroAlt, '(min-width: 1240px) 1200px, 95vw', true)}</div></div>`;
};

// The guide on a product page: what it is, and the first chapters of its first parts.
const guideTeaser = (c, key, tint) => {
  const p = c[key];
  const g = guides[key];
  if (!g) return '';
  const body = `<div><h2>${esc(p.guideTitle)}</h2><p class="text">${esc(p.guideText)}</p><p class="actions"><a class="button" href="${g.base}"${english(c)}>${esc(p.guideCta)}</a></p></div>
      <ul class="plain guides">${g.pages.filter((page) => p.guidePicks[page.file.slice(6, -3)]).map((page) => `<li><a href="${page.url}"${english(c)}>${esc(p.guidePicks[page.file.slice(6, -3)])}</a></li>`).join('')}</ul>`;
  return tint ? `<section class="tint" id="guide"><div class="wrap split">${body}</div></section>` : `<section class="wrap split" id="guide">${body}</section>`;
};

const guideNav = (g, here) => `<nav class="chapters" aria-label="${esc(g.title)}"><a class="up" href="${g.base}"${here ? '' : ' aria-current="page"'}>${esc(g.title)}</a>
      ${g.parts.map((part) => `<h2>${esc(part.title)}</h2><ul>${part.pages.map((page) => `<li><a href="${page.url}"${page === here ? ' aria-current="page"' : ''}>${esc(page.title)}</a>${page === here && page.headings.length > 1 ? `<ul>${page.headings.map(([id, label]) => `<li><a href="#${id}">${esc(label)}</a></li>`).join('')}</ul>` : ''}</li>`).join('')}</ul>`).join('\n      ')}</nav>`;
function chapter(g, page) {
  const at = g.pages.indexOf(page);
  const step = (to, rel, label) => (to ? `<a rel="${rel}" href="${to.url}"><span>${label}</span>${esc(to.title)}</a>` : '<span></span>');
  return `<div class="wrap guide">${guideNav(g, page)}
    <article><p class="where"><a href="${g.base}">${esc(g.title)}</a> / ${esc(page.part)}</p>
      <p class="small">${esc(en[g.product].guideNote)}</p>
      ${page.html}
      <nav class="steps-nav" aria-label="${en.ui.chapters}">${step(g.pages[at - 1], 'prev', en.ui.previous)}${step(g.pages[at + 1], 'next', en.ui.next)}</nav></article></div>`;
}
const contents = (g) => `<div class="wrap guide">${guideNav(g)}
    <article><h1>${esc(g.title)}</h1><div class="lead">${g.intro}</div>${g.product === 'press' ? `<p class="notice">${esc(en.press.guideNote)}</p>` : ''}
      ${g.parts.map((part) => `<h2>${esc(part.title)}</h2><ul class="contents">${part.pages.map((page) => `<li><a href="${page.url}">${esc(page.title)}</a>${page.purpose ? `<p>${esc(page.purpose)}</p>` : ''}</li>`).join('')}</ul>`).join('\n      ')}
      ${en[g.product].guideMore ? `<p class="small">${esc(en[g.product].guideMore)}</p>` : ''}</article></div>`;

function press(c) {
  const p = c.press;
  return `${hero(c, 'press', 'press-editor', '#start')}
    <section class="wrap split"><div><h2>${esc(p.editorTitle)}</h2><p class="text">${esc(p.editorText)}</p></div>${rows(p.editorPoints, 'facts')}</section>
    <section class="tint"><div class="wrap"><h2>${esc(p.sitesTitle)}</h2><p class="text">${esc(p.sitesText)}</p>
      <div class="sites">${p.sites.map(([n, cap, alt]) => `<figure>${img(n, alt, '(min-width: 900px) 580px, 95vw')}<figcaption>${esc(cap)}</figcaption></figure>`).join('')}</div></div></section>
    <section id="start" class="wrap split"><div><h2>${esc(p.startTitle)}</h2><ol class="steps">${p.start.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol></div>
      <div><figure class="terminal"><figcaption>${esc(p.termNote)}</figcaption><pre tabindex="0"><code>.\\press.exe serve</code></pre></figure><p class="text">${esc(p.startAfter)}</p>${release.press ? `<p class="actions"><a class="button" href="${release.press}">${c.ui.download}</a></p>` : `<p class="small">${c.ui.pending}</p>`}</div></section>
    <section class="tint"><div class="wrap split"><div><h2>${esc(p.wpTitle)}</h2><p class="text">${esc(p.wpText)}</p><p class="small">${esc(p.wpNote)}</p></div>${rows(p.wp, 'facts')}</div></section>
    <section class="wrap speed"><p class="figure">${p.speedNumber}</p><div><h2>${esc(p.speedTitle)}</h2><p class="text">${esc(p.speedText)}</p></div></section>
    <section class="tint"><div class="wrap"><h2>${esc(p.listTitle)}</h2><div class="columns">${p.list.map(([t, items]) => `<div><h3>${esc(t)}</h3>${list(items)}</div>`).join('')}</div></div></section>
    <section class="wrap split"><div><h2>${esc(p.nextTitle)}</h2><p class="text">${esc(p.nextText)}</p></div>${rows(p.next, 'facts')}</section>
    <section class="wrap split"><h2>${esc(p.limitsTitle)}</h2>${list(p.limits, 'plain')}</section>
    ${guideTeaser(c, 'press', true)}`;
}

// Every system with its files, sizes and checksums. A system without files says why.
function downloadSection(c) {
  const p = c.lite;
  const mega = (bytes) => `${(bytes / 1e6).toLocaleString(c.lang, { maximumFractionDigits: 1 })} MB`;
  return `<section id="download" class="tint"><div class="wrap"><h2>${esc(p.downloadTitle)}</h2><p class="text">${esc(p.downloadText)}</p>
      <div class="columns three downloads">${Object.entries(p.systems).map(([system, [name, needs, note]]) => `<div><h3>${esc(name)}</h3><p>${esc(needs)}</p>
        ${downloads.files.filter((f) => f.system === system).map((f) => `<p class="file"><a class="button" href="/download/${f.name}" download>${esc(p.files[f.name.split('.').pop()])}</a><span>${f.name.split('.').pop()}, ${mega(f.size)}</span></p><details><summary>${esc(p.checksum)}</summary><code>${f.sha256}</code></details>`).join('')}
        <p class="small">${esc(note)}</p></div>`).join('')}</div>
      <p class="small">${esc(p.licenceText)} <a href="/download/LICENSE.txt"${english(c)}>${esc(p.licence)}</a>.</p></div></section>`;
}

function lite(c) {
  const p = c.lite;
  return `${hero(c, 'lite', 'lite-home', '#tour')}
    <section id="tour" class="wrap"><h2>${esc(p.tourTitle)}</h2>
      <div class="tour" data-tour data-label="${esc(p.tourLabel)}">${p.tour.map(([n, t, d, alt]) => `<article id="${n}" data-title="${esc(t)}"><h3>${esc(t)}</h3><p class="text">${esc(d)}</p>${img(shot(c, n), alt, '(min-width: 1240px) 1200px, 95vw')}</article>`).join('')}</div></section>
    ${downloadSection(c)}
    <section><div class="wrap split"><h2>${esc(p.moreTitle)}</h2><p class="text large">${esc(p.more)}</p></div></section>
    <section class="wrap split"><div><h2>${esc(p.deTitle)}</h2><p class="text">${esc(p.deText)}</p></div>${rows(p.de, 'facts')}</section>
    <section class="tint"><div class="wrap split"><div><h2>${esc(p.countriesTitle)}</h2><p class="text">${esc(p.countriesText)}</p></div>${rows(p.countries, 'facts')}</div></section>
    <section><div class="wrap"><h2>${esc(p.dataTitle)}</h2><div class="columns three">${p.data.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div><p class="small">${esc(p.dataNote)}</p></div></section>
    <section class="tint"><div class="wrap split"><h2>${esc(p.aiTitle)}</h2><p class="text large">${esc(p.aiText)}</p></div></section>
    <section><div class="wrap split"><h2>${esc(p.faqTitle)}</h2><div class="faq">${p.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>
    ${guideTeaser(c, 'lite', true)}`;
}

// Legal pages are Markdown with a few basics: headings, lists, tables, bold, code and links.
// A page that still has [gaps] is only built with --draft, so that it cannot go online by mistake.
const draft = process.argv.includes('--draft');
const text = (c, page) => readFileSync(new URL(`./src/legal/${page}.${c.lang}.md`, import.meta.url), 'utf8').replaceAll('\r', '');
const open = (page) => [de, en].flatMap((c) => (text(c, page).match(/^>|\[[^\]]+\](?!\()/gm) ? [`src/legal/${page}.${c.lang}.md`] : []));
const legal = ['privacy', 'imprint'].filter((page) => draft || !open(page).length);
const inline = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/`(.+?)`/g, '<code>$1</code>')
  .replace(/\[([^\]]+)\]\((https:[^)]+)\)/g, '<a href="$2">$1</a>')
  .replaceAll(email, `<a href="mailto:${email}">${email}</a>`)
  .replaceAll('\\\n', '<br>');
function markdown(source) {
  return source.trim().split(/\n{2,}/).map((block) => {
    const lines = block.split('\n');
    if (block.startsWith('# ')) return `<h1>${inline(block.slice(2))}</h1>`;
    if (block.startsWith('## ')) return `<h2>${inline(block.slice(3))}</h2>`;
    if (block.startsWith('> ')) return `<p class="notice">${inline(block.slice(2))}</p>`;
    if (block.startsWith('- ')) return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
    if (block.startsWith('| ')) {
      const [head, , ...body] = lines.map((l) => l.slice(2, -2).split(' | '));
      return `<div class="scroll" tabindex="0"><table><thead><tr>${head.map((s) => `<th scope="col">${inline(s)}</th>`).join('')}</tr></thead><tbody>${body.map(([t, ...v]) => `<tr><th scope="row">${inline(t)}</th>${v.map((s) => `<td>${inline(s)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    return `<p>${inline(block)}</p>`;
  }).join('\n');
}
const legalPage = (page) => (c) => `<article class="wrap legal">${markdown(text(c, page))}</article>`;

// `at` is set for a page of a guide: { title, description, url }. Such a page has no German version,
// so the language link leads to the German product page.
function layout(c, key, body, at) {
  const p = at ?? c[key] ?? c.legal[key];
  const o = c === de ? en : de;
  const here = domain + (at?.url ?? url(c, key));
  const links = ['press', 'lite'].map((k) => `<a href="${url(c, k)}"${k === key ? ` aria-current="${at ? 'true' : 'page'}"` : ''}>${c.names[k]}</a>`).join('');
  const manuals = Object.keys(guides).map((k) => `<a href="${guides[k].base}"${english(c)}${at?.url === guides[k].base ? ' aria-current="page"' : ''}>${esc(c.ui.guides[k])}</a>`).join('');
  const alternates = at ? '' : `
  <link rel="alternate" hreflang="de" href="${domain + url(de, key)}">
  <link rel="alternate" hreflang="en" href="${domain + url(en, key)}">
  <link rel="alternate" hreflang="x-default" href="${domain + url(en, key)}">`;
  const social = domain + `/assets/img/${shot(c, key === 'lite' ? 'lite-home' : 'press-editor')}-1600.webp`;
  return `<!doctype html>
<html lang="${c.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.description)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Opesora">
  <meta property="og:title" content="${esc(p.title)}">
  <meta property="og:description" content="${esc(p.description)}">
  <meta property="og:url" content="${here}">
  <meta property="og:image" content="${social}">
  <link rel="canonical" href="${here}">${alternates}${at ? `\n  <link rel="alternate" type="text/markdown" href="${at.url}index.md">` : ''}
  <link rel="preload" href="/assets/fonts/schibsted-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">
  <link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
  <script defer src="/assets/site.js"></script>
</head>
<body class="page-${key}">
  <a class="skip" href="#main">${c.ui.skip}</a>
  <header class="top"><div class="wrap"><a class="brand" href="${c.base}" aria-label="${c.ui.home}">${mark}opesora</a>
    <nav aria-label="${c.ui.nav}">${links}</nav>
    <a class="lang" href="${url(o, key)}" hreflang="${o.lang}" lang="${o.lang}">${c.other.label}</a></div></header>
  <main id="main">
    ${body}
  </main>
  <footer><div class="wrap"><div><a class="brand" href="${c.base}" aria-label="${c.ui.home}">${mark}opesora</a><p>${c.ui.tagline}</p></div>
    <nav aria-label="${c.ui.footer}">${links}${manuals}<a href="${url(o, key)}" hreflang="${o.lang}" lang="${o.lang}">${c.other.label}</a></nav>
    <nav aria-label="${c.ui.contact}"><a href="mailto:${email}">${email}</a>${legal.map((k) => `<a href="${url(c, k)}"${k === key ? ' aria-current="page"' : ''}>${c.legal[k].name}</a>`).join('')}</nav>
    <p class="small">${c.ui.shots}</p></div></footer>
</body>
</html>
`;
}

await rm(root, { recursive: true, force: true });
await mkdir(root, { recursive: true });
const hidden = Object.keys(guidesOnline).filter((key) => !guidesOnline[key]).map((key) => join('assets', 'guides', key));
await cp(new URL('./public/', import.meta.url), root, { recursive: true, filter: (from) => !hidden.some((path) => from.endsWith(path)) });
// A changed or missing program stops the build, so that a page never names a wrong checksum.
await mkdir(new URL('download/', root), { recursive: true });
for (const file of downloads.files) {
  const from = new URL(`./downloads/${file.name}`, import.meta.url);
  const bytes = readFileSync(from);
  if (createHash('sha256').update(bytes).digest('hex') !== file.sha256) throw new Error(`${file.name} differs from src/downloads.json`);
  await writeFile(new URL(`download/${file.name}`, root), bytes);
}
await cp(new URL('./src/legal/LICENSE.txt', import.meta.url), new URL('download/LICENSE.txt', root));
for (const c of [de, en]) {
  for (const [key, render] of Object.entries({ home, press, lite, ...Object.fromEntries(legal.map((page) => [page, legalPage(page)])) })) {
    const dir = new URL('.' + url(c, key), root);
    await mkdir(dir, { recursive: true });
    await writeFile(new URL('index.html', dir), layout(c, key, render(c)));
  }
}
for (const [key, g] of Object.entries(guides)) {
  const about = (title) => `${title} | ${en.names[key] === 'Press' ? 'Opesora Press' : 'Opesora Desktop Lite'}`;
  const short = (s) => (s.length > 160 ? s.slice(0, s.lastIndexOf(' ', 157)).replace(/[,.;:]$/, '') + ' …' : s);
  for (const page of [null, ...g.pages]) {
    const at = page
      ? { title: about(page.title), description: short(page.description), url: page.url }
      : { title: about('User guide'), description: en[key].guideText, url: g.base };
    const dir = new URL('.' + at.url, root);
    await mkdir(dir, { recursive: true });
    await writeFile(new URL('index.html', dir), layout(en, key, page ? chapter(g, page) : contents(g), at));
    await writeFile(new URL('index.md', dir), (page ?? g).markdown);
  }
}
// The table of contents for assistants, see https://llmstxt.org.
const online = Object.values(guides);
await writeFile(new URL('llms.txt', root), `# Opesora\n\n> ${en.home.description}\n\nEvery page of the guides as Markdown. All of them in one file: ${domain}/llms-full.txt\n\n${online.map((g) => g.markdown.replace(/^#/gm, '##')).join('\n')}`);
await writeFile(new URL('llms-full.txt', root), online.flatMap((g) => g.pages.map((page) => page.markdown)).join('\n---\n\n'));
for (const file of ['privacy', 'imprint'].flatMap(open)) console.warn(`${draft ? 'Draft' : 'Left out'}: ${file} still has gaps.`);
