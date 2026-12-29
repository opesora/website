import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { domain, email, guidesOnline, release } from './src/site.mjs';
import de from './src/copy.de.mjs';
import en from './src/copy.en.mjs';
import nl from './src/copy.nl.mjs';
import uk from './src/copy.uk.mjs';
import { guide } from './src/guide.mjs';

const root = new URL('./dist/', import.meta.url);
const languages = [de, en, nl, uk];
// The programs are in the releases of github.com/opesora/dist. stage-downloads.mjs lists them here.
const downloads = JSON.parse(readFileSync(new URL('./src/downloads.json', import.meta.url), 'utf8'));
const fileUrl = (key, file) => `https://github.com/opesora/dist/releases/download/${downloads[key].tag}/${file.name}`;
const product = { press: 'Opesora Press', lite: 'Opesora Desktop Lite' };
const paths = { home: '', press: 'press/', lite: 'desktop-lite/' };
const url = (c, page) => c.base + (paths[page] ?? (page === 'guides' ? c.guides.path : c.legal[page].path));
// Every guide in every language it has. A page links to its own language, and to English where that is missing.
const online = ['press', 'lite'].filter((key) => guidesOnline[key]);
const manuals = Object.fromEntries(online.map((key) => [key, Object.fromEntries(languages
  .map((c) => [c.lang, guide(key, c.lang, `${url(c, key)}guide/`, `${url(en, key)}guide/`, c.ui.english, c.ui.unwritten)]).filter(([, g]) => g))]));
const manual = (c, key) => manuals[key]?.[c.lang] ?? manuals[key]?.en;
const foreign = (c, g) => (g.lang === c.lang ? '' : ` hreflang="${g.lang}"`);
const note = (c, g) => (g.lang === c.lang ? '' : ` (${c.ui.english})`);
const english = (c) => (c === en ? '' : ' hreflang="en"');
// Links from a feature to the chapters that explain it.
const read = (c, key, slugs) => {
  const g = manual(c, key);
  if (!g) return '';
  const links = slugs.map((slug) => {
    const page = g.pages.find((p) => p.slug === slug);
    if (!page) throw new Error(`${key} guide (${g.lang}) has no chapter ${slug}`);
    const title = g.lang === c.lang ? page.title : c[key].chapters[slug];
    if (!title) throw new Error(`src/copy.${c.lang}.mjs: ${key}.chapters.${slug} is missing`);
    return `<a href="${page.url}"${foreign(c, g)}>${esc(title)}</a>`;
  });
  return `<p class="read">${esc(c.ui.inGuide)}${note(c, g)}: ${links.join(', ')}</p>`;
};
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
// Program screens are shown in the language of the page. The sample sites made with Press are English.
const shot = (c, name) => (name.startsWith('lite-') || name === 'press-editor' ? `${name}-${c.lang}` : name);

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
    <section class="wrap split"><div><h2>${esc(c.guides.h1)}</h2><p class="text">${esc(c.guides.lead)}</p><p class="actions"><a class="button" href="${url(c, 'guides')}">${esc(c.guides.cta)}</a></p></div>
      <ul class="plain guides">${online.map((k) => `<li><a href="${manual(c, k).base}"${foreign(c, manual(c, k))}>${esc(c.ui.guides[k])}${note(c, manual(c, k))}</a><p>${esc(c.guides[k])}</p></li>`).join('')}</ul></section>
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

const picks = {
  press: ['install', 'first-site', 'wordpress', 'write-a-post', 'themes', 'backups'],
  lite: ['what-this-is', 'install', 'create-business', 'example-business', 'invoices', 'bank', 'backup-restore'],
};
// The guide on a product page: what it is, and the first chapters of its first parts.
const guideTeaser = (c, key, tint) => {
  const p = c[key];
  const g = manual(c, key);
  if (!g) return '';
  const title = (page) => (g.lang === c.lang ? page.title : p.chapters[page.slug]);
  const body = `<div><h2>${esc(p.guideTitle)}</h2><p class="text">${esc(p.guideText)}</p>${g.lang === c.lang ? '' : `<p class="small">${esc(c.ui.englishOnly)}</p>`}<p class="actions"><a class="button" href="${g.base}"${foreign(c, g)}>${esc(p.guideCta)}</a></p></div>
      <ul class="plain guides">${picks[key].map((slug) => g.pages.find((page) => page.slug === slug)).map((page) => `<li><a href="${page.url}"${foreign(c, g)}>${esc(title(page))}</a></li>`).join('')}</ul>`;
  return tint ? `<section class="tint" id="guide"><div class="wrap split">${body}</div></section>` : `<section class="wrap split" id="guide">${body}</section>`;
};

const guideNav = (g, here) => `<nav class="chapters" aria-label="${esc(g.title)}"><a class="up" href="${g.base}"${here ? '' : ' aria-current="page"'}>${esc(g.title)}</a>
      ${g.parts.map((part) => `<h2>${esc(part.title)}</h2><ul>${part.pages.map((page) => `<li><a href="${page.url}"${page === here ? ' aria-current="page"' : ''}>${esc(page.title)}</a>${page === here && page.headings.length > 1 ? `<ul>${page.headings.map(([id, label]) => `<li><a href="#${id}">${esc(label)}</a></li>`).join('')}</ul>` : ''}</li>`).join('')}</ul>`).join('\n      ')}</nav>`;
function chapter(c, g, page) {
  const at = g.pages.indexOf(page);
  const step = (to, rel, label) => (to ? `<a rel="${rel}" href="${to.url}"><span>${label}</span>${esc(to.title)}</a>` : '<span></span>');
  return `<div class="wrap guide">${guideNav(g, page)}
    <article><p class="where"><a href="${g.base}">${esc(g.title)}</a> / ${esc(page.part)}</p>
      <p class="small">${esc(c[g.product].guideNote)}</p>
      ${page.html}
      <nav class="steps-nav" aria-label="${c.ui.chapters}">${step(g.pages[at - 1], 'prev', c.ui.previous)}${step(g.pages[at + 1], 'next', c.ui.next)}</nav></article></div>`;
}
// The English reference pages that a translated guide points to.
const references = (c, part) => part.links.map((link) => `<li><a href="${link.url}" hreflang="en">${esc(link.title)}</a> (${c.ui.english})</li>`).join('');
const contents = (c, g) => `<div class="wrap guide">${guideNav(g)}
    <article><h1>${esc(g.title)}</h1><div class="lead">${g.intro}</div>${g.product === 'press' ? `<p class="small">${esc(c.press.guideNote)}</p>` : ''}
      ${g.parts.map((part) => `<h2>${esc(part.title)}</h2><ul class="contents">${part.pages.map((page) => `<li><a href="${page.url}">${esc(page.title)}</a>${page.purpose ? `<p>${esc(page.purpose)}</p>` : ''}</li>`).join('')}${references(c, part)}</ul>`).join('\n      ')}
      ${c[g.product].guideMore ? `<p class="small">${esc(c[g.product].guideMore)}</p>` : ''}</article></div>`;

// Both guides with every chapter on one page.
function guidesPage(c) {
  const one = (key) => {
    const g = manual(c, key);
    return `<section class="${key} manual" id="${key}" aria-labelledby="${key}-title"><div class="wrap"><h2 id="${key}-title">${esc(c.ui.guides[key])}</h2>
      <p class="text">${esc(c.guides[key])}</p>${g.lang === c.lang ? '' : `<p class="small">${esc(c.ui.englishOnly)}</p>`}
      <p class="actions"><a class="button" href="${g.base}"${foreign(c, g)}>${esc(c[key].guideCta)}</a></p>
      <div class="columns three"${g.lang === c.lang ? '' : ` lang="${g.lang}"`}>${g.parts.map((part) => `<div><h3>${esc(part.title)}</h3><ul>${part.pages.map((page) => `<li><a href="${page.url}"${foreign(c, g)}>${esc(page.title)}</a></li>`).join('')}${references(c, part)}</ul></div>`).join('')}</div></div></section>`;
  };
  return `<div class="intro wrap"><h1>${esc(c.guides.h1)}</h1><p class="lead">${esc(c.guides.lead)}</p></div>${online.map(one).join('\n    ')}`;
}

function press(c) {
  const p = c.press;
  return `${hero(c, 'press', 'press-editor', '#start')}
    <section class="wrap split"><div><h2>${esc(p.editorTitle)}</h2><p class="text">${esc(p.editorText)}</p>${read(c, 'press', ['write-a-post', 'blocks', 'schedule'])}</div>${rows(p.editorPoints, 'facts')}</section>
    <section class="tint"><div class="wrap"><h2>${esc(p.sitesTitle)}</h2><p class="text">${esc(p.sitesText)}</p>${read(c, 'press', ['first-site', 'themes', 'menus'])}
      <div class="sites">${p.sites.map(([n, cap, alt]) => `<figure>${img(n, alt, '(min-width: 900px) 580px, 95vw')}<figcaption>${esc(cap)}</figcaption></figure>`).join('')}</div></div></section>
    <section id="start" class="wrap split"><div><h2>${esc(p.startTitle)}</h2><ol class="steps">${p.start.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol></div>
      <div><figure class="terminal"><figcaption>${esc(p.termNote)}</figcaption><pre tabindex="0"><code>.\\press.exe serve</code></pre></figure><p class="text">${esc(p.startAfter)}</p>${release.press ? `<p class="actions"><a class="button" href="${release.press}">${c.ui.download}</a></p>` : `<p class="small">${c.ui.pending}</p>`}${read(c, 'press', ['install', 'go-live'])}</div></section>
    ${downloadSection(c, 'press')}
    <section><div class="wrap split"><div><h2>${esc(p.wpTitle)}</h2><p class="text">${esc(p.wpText)}</p><p class="small">${esc(p.wpNote)}</p>${read(c, 'press', ['wordpress'])}</div>${rows(p.wp, 'facts')}</div></section>
    <section class="wrap speed"><p class="figure">${p.speedNumber}</p><div><h2>${esc(p.speedTitle)}</h2><p class="text">${esc(p.speedText)}</p></div></section>
    <section class="tint"><div class="wrap"><h2>${esc(p.listTitle)}</h2><div class="columns">${p.list.map(([t, items]) => `<div><h3>${esc(t)}</h3>${list(items)}</div>`).join('')}</div></div></section>
    <section class="wrap split"><div><h2>${esc(p.nextTitle)}</h2><p class="text">${esc(p.nextText)}</p>${read(c, 'press', ['backups', 'newsletter', 'sharing', 'languages', 'update'])}</div>${rows(p.next, 'facts')}</section>
    <section class="wrap split"><h2>${esc(p.limitsTitle)}</h2>${list(p.limits, 'plain')}</section>
    ${guideTeaser(c, 'press', true)}`;
}

// Every system with its files, sizes and checksums. A system without files says why.
function downloadSection(c, key) {
  const p = c[key];
  const kind = (f) => f.name.match(/\.(tar\.gz|\w+)$/)[1];
  const label = (f) => p.files[kind(f)] ?? p.files[f.name.match(/(\w+-\w+)\.(?:zip|tar\.gz)$/)[1]];
  const mega = (bytes) => `${(bytes / 1e6).toLocaleString(c.lang, { maximumFractionDigits: 1 })} MB`;
  return `<section id="download" class="tint"><div class="wrap"><h2>${esc(p.downloadTitle)}</h2><p class="text">${esc(p.downloadText)}</p>
      <div class="columns three downloads">${Object.entries(p.systems).map(([system, [name, needs, note]]) => `<div><h3>${esc(name)}</h3><p>${esc(needs)}</p>
        ${downloads[key].files.filter((f) => f.system === system).map((f) => `<p class="file"><a class="button" href="${fileUrl(key, f)}">${esc(label(f))}</a><span>${kind(f)}, ${mega(f.size)}</span></p><details><summary>${esc(c.lite.checksum)}</summary><code>${f.sha256}</code></details>`).join('')}
        <p class="small">${esc(note)}</p></div>`).join('')}</div>${read(c, key, ['install'])}
      <p class="small">${esc(c.lite.licenceText)} <a href="/download/LICENSE.txt"${english(c)}>${esc(c.lite.licence)}</a>.</p></div></section>`;
}

const topics = {
  'lite-sales': ['quotes', 'invoices', 'reminders'],
  'lite-project': ['projects'],
  'lite-purchases': ['bills', 'e-invoices'],
  'lite-finance': ['bank', 'month-end', 'reports'],
};
function lite(c) {
  const p = c.lite;
  return `${hero(c, 'lite', 'lite-home', '#tour')}
    <section id="tour" class="wrap"><h2>${esc(p.tourTitle)}</h2>
      <div class="tour" data-tour data-label="${esc(p.tourLabel)}">${p.tour.map(([n, t, d, alt]) => `<article id="${n}" data-title="${esc(t)}"><h3>${esc(t)}</h3><p class="text">${esc(d)}</p>${read(c, 'lite', topics[n])}${img(shot(c, n), alt, '(min-width: 1240px) 1200px, 95vw')}</article>`).join('')}</div></section>
    ${downloadSection(c, 'lite')}
    <section><div class="wrap split"><h2>${esc(p.moreTitle)}</h2><div><p class="text large">${esc(p.more)}</p>${read(c, 'lite', ['stock', 'job-cards', 'people'])}</div></div></section>
    <section class="wrap split"><div><h2>${esc(p.deTitle)}</h2><p class="text">${esc(p.deText)}</p>${read(c, 'lite', ['germany-status', 'vat-return', 'datev', 'e-bilanz'])}</div>${rows(p.de, 'facts')}</section>
    <section class="tint"><div class="wrap split"><div><h2>${esc(p.countriesTitle)}</h2><p class="text">${esc(p.countriesText)}</p>${read(c, 'lite', ['create-business'])}</div>${rows(p.countries, 'facts')}</div></section>
    <section><div class="wrap"><h2>${esc(p.dataTitle)}</h2><div class="columns three">${p.data.map(([t, d]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div><p class="small">${esc(p.dataNote)}</p>${read(c, 'lite', ['where-data-lives', 'backup-restore'])}</div></section>
    <section class="tint"><div class="wrap split"><h2>${esc(p.aiTitle)}</h2><div><p class="text large">${esc(p.aiText)}</p>${read(c, 'lite', ['ai-workbench'])}</div></div></section>
    <section><div class="wrap split"><h2>${esc(p.faqTitle)}</h2><div class="faq">${p.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>
    ${guideTeaser(c, 'lite', true)}`;
}

// Legal pages are Markdown with a few basics: headings, lists, tables, bold, code and links.
// A page that still has [gaps] is only built with --draft, so that it cannot go online by mistake.
const draft = process.argv.includes('--draft');
const text = (c, page) => readFileSync(new URL(`./src/legal/${page}.${c.lang}.md`, import.meta.url), 'utf8').replaceAll('\r', '');
const open = (page) => languages.flatMap((c) => (text(c, page).match(/^>|\[[^\]]+\](?!\()/gm) ? [`src/legal/${page}.${c.lang}.md`] : []));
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

// What the page is about, for search engines, see https://schema.org. Only facts that the page states too.
const systems = { press: 'Windows, Linux', lite: 'Windows, Linux' };
const kinds = { press: 'WebApplication', lite: 'BusinessApplication' };
function facts(c, key) {
  if (key === 'home') return { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Opesora', url: domain + c.base, inLanguage: c.lang };
  if (!systems[key]) return null;
  return {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: product[key], description: c[key].description,
    url: domain + url(c, key), image: `${domain}/assets/img/${shot(c, key === 'lite' ? 'lite-home' : 'press-editor')}-social.jpg`,
    applicationCategory: kinds[key], operatingSystem: systems[key], inLanguage: c.lang,
    softwareVersion: downloads[key].version,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  };
}
const missing = (c) => `<article class="wrap legal"><h1>${esc(c.missing.title)}</h1><p>${esc(c.missing.text)}</p><ul>${['home', 'press', 'lite', 'guides']
  .map((k) => `<li><a href="${url(c, k)}">${esc({ home: c.ui.home, guides: c.guides.name }[k] ?? c.names[k])}</a></li>`).join('')}</ul></article>`;

// `at` is set for a page of a guide: { title, description, url, others }. `others` has the address of the same
// page in every language it exists in. Where it is missing, the language link leads to the page with all guides.
function layout(c, key, body, at) {
  const p = at ?? c[key] ?? c.legal[key];
  const here = domain + (at?.url ?? url(c, key));
  const links = ['press', 'lite'].map((k) => `<a href="${url(c, k)}"${k === key ? ` aria-current="${at ? 'true' : 'page'}"` : ''}>${c.names[k]}</a>`).join('');
  const library = `<a href="${url(c, 'guides')}"${key === 'guides' ? ' aria-current="page"' : ''}>${esc(c.guides.name)}</a>`;
  const handbooks = online.map((k) => [k, manual(c, k)]).map(([k, g]) => `<a href="${g.base}"${foreign(c, g)}${at?.url === g.base ? ' aria-current="page"' : ''}>${esc(c.ui.guides[k])}${note(c, g)}</a>`).join('');
  const same = (o) => (at ? at.others[o.lang] : url(o, key));
  // "UK" would read as United Kingdom.
  const code = (o) => (o === uk ? 'УКР' : o.lang.toUpperCase());
  const switcher = (label) => languages.map((o) => `<a href="${same(o) ?? url(o, 'guides')}" hreflang="${o.lang}" lang="${o.lang}"${o === c ? ' aria-current="true"' : ''}${label === 'short' ? ` title="${o.name}" aria-label="${o.name}"` : ''}>${label === 'short' ? code(o) : o.name}</a>`).join('');
  const versions = languages.filter(same);
  const alternates = versions.length < 2 ? '' : [...versions.map((o) => [o.lang, o]), ['x-default', en]]
    .map(([lang, o]) => `\n  <link rel="alternate" hreflang="${lang}" href="${domain + same(o)}">`).join('');
  // JPEG at 1200 by 630, because not every service that previews a link reads WebP.
  const social = domain + `/assets/img/${shot(c, key === 'lite' ? 'lite-home' : 'press-editor')}-social.jpg`;
  const data = at ? null : facts(c, key);
  // The page for a wrong address has no address of its own.
  const address = key === 'missing' ? '\n  <meta name="robots" content="noindex">' : `
  <link rel="canonical" href="${here}">${alternates}${at ? `\n  <link rel="alternate" type="text/markdown" href="${at.url}index.md">` : ''}`;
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
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">${address}
  <link rel="preload" href="/assets/fonts/${c === uk ? 'geist-cyrillic' : 'schibsted-grotesk-latin'}-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">
  <link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
  <script defer src="/assets/site.js"></script>${data ? `\n  <script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>` : ''}
</head>
<body class="page-${key}">
  <a class="skip" href="#main">${c.ui.skip}</a>
  <header class="top"><div class="wrap"><a class="brand" href="${c.base}" aria-label="${c.ui.home}">${mark}opesora</a>
    <nav aria-label="${c.ui.nav}">${links}${library}</nav>
    <nav class="langs" aria-label="${c.ui.language}">${switcher('short')}</nav></div></header>
  <main id="main">
    ${body}
  </main>
  <footer><div class="wrap"><div><a class="brand" href="${c.base}" aria-label="${c.ui.home}">${mark}opesora</a><p>${c.ui.tagline}</p></div>
    <nav aria-label="${c.ui.footer}">${links}${handbooks}</nav>
    <nav aria-label="${c.ui.language}">${switcher('long')}</nav>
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
await mkdir(new URL('download/', root), { recursive: true });
// Desktop Lite was once downloaded from this website. Its old addresses lead to the same file.
// Links to 0.1.16 were on this website before the programs moved to GitHub.
const earlier = ['Setup.exe', 'Linux-x64.deb', 'Linux-x64.rpm'].map((end) => `Desktop-Lite-0.1.16-${end}`)
  .map((name) => `/download/${name} https://github.com/opesora/dist/releases/download/desktop-lite-v0.1.16/${name} 302\n`);
await writeFile(new URL('_redirects', root), downloads.lite.files.map((file) => `/download/${file.name} ${fileUrl('lite', file)} 302\n`).concat(earlier).join(''));
await cp(new URL('./src/legal/LICENSE.txt', import.meta.url), new URL('download/LICENSE.txt', root));
for (const c of languages) {
  for (const [key, render] of Object.entries({ home, press, lite, guides: guidesPage, ...Object.fromEntries(legal.map((page) => [page, legalPage(page)])) })) {
    const dir = new URL('.' + url(c, key), root);
    await mkdir(dir, { recursive: true });
    await writeFile(new URL('index.html', dir), layout(c, key, render(c)));
  }
}
// Cloudflare shows the nearest 404.html above a wrong address, so each language has its own.
const starts = Object.fromEntries(languages.map((c) => [c.lang, c.base]));
for (const c of languages) {
  const at = { title: `${c.missing.title} | Opesora`, description: c.missing.text, url: c.base, others: starts };
  await writeFile(new URL(`.${c.base}404.html`, root), layout(c, 'missing', missing(c), at));
}
const short = (s) => (s.length > 160 ? s.slice(0, s.lastIndexOf(' ', 157)).replace(/[,.;:]$/, '') + ' …' : s);
for (const [key, versions] of Object.entries(manuals)) {
  for (const g of Object.values(versions)) {
    const c = languages.find((l) => l.lang === g.lang);
    for (const page of [null, ...g.pages]) {
      const others = Object.fromEntries(Object.values(versions)
        .map((o) => [o.lang, page ? o.pages.find((p) => p.slug === page.slug)?.url : o.base]).filter(([, to]) => to));
      const at = page
        ? { title: `${page.title} | ${product[key]}`, description: short(page.description), url: page.url, others }
        : { title: `${g.title} | Opesora`, description: c[key].guideText, url: g.base, others };
      const dir = new URL('.' + at.url, root);
      await mkdir(dir, { recursive: true });
      await writeFile(new URL('index.html', dir), layout(c, key, page ? chapter(c, g, page) : contents(c, g), at));
      await writeFile(new URL('index.md', dir), (page ?? g).markdown);
    }
  }
}
// The table of contents for assistants, see https://llmstxt.org. The full text is the English one.
const texts = online.map((key) => manuals[key].en);
const translated = online.flatMap((key) => Object.values(manuals[key]).filter((g) => g.lang !== 'en')
  .map((g) => `- [${g.title}](${domain}${g.base}index.md): ${languages.find((c) => c.lang === g.lang).name}`));
await writeFile(new URL('llms.txt', root), `# Opesora\n\n> ${en.home.description}\n\nEvery page of the guides as Markdown. The English guides in one file: ${domain}/llms-full.txt\n\n${texts.map((g) => g.markdown.replace(/^#/gm, '##')).join('\n')}\n## Translations\n\n${translated.join('\n')}\n`);
await writeFile(new URL('llms-full.txt', root), texts.flatMap((g) => g.pages.map((page) => page.markdown)).join('\n---\n\n'));
// Every page with its languages for search engines.
const map = languages.flatMap((c) => ['home', 'press', 'lite', 'guides', ...legal].map((key) => url(c, key)))
  .concat(online.flatMap((key) => Object.values(manuals[key]).flatMap((g) => [g.base, ...g.pages.map((page) => page.url)])));
await writeFile(new URL('sitemap.xml', root), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${map.map((to) => `<url><loc>${domain}${to}</loc></url>`).join('\n')}\n</urlset>\n`);
await writeFile(new URL('robots.txt', root), `User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`);
for (const file of ['privacy', 'imprint'].flatMap(open)) console.warn(`${draft ? 'Draft' : 'Left out'}: ${file} still has gaps.`);
