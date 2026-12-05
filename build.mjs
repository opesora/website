import { cp, mkdir, writeFile } from 'node:fs/promises';
import { copy } from './src/copy.mjs';

const root = new URL('./dist/', import.meta.url);
const domain = 'https://opesora.com';
const escape = (text) => text.replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);
const mark = '<span class="mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
const arrow = '<span aria-hidden="true">↗</span>';
const sections = ['product', 'example', 'pilot'];

function demo(c) {
  const d = c.demo;
  const panels = [
    '<div class="app-heading"><strong>' + d.area + '</strong><span>' + d.period + '</span></div>'
    + '<div class="kpis">' + d.kpis.map((label, i) => '<div><span>' + label + '</span><b>' + [24, 6, 8][i] + '</b><i aria-hidden="true"></i></div>').join('') + '</div>'
    + '<div class="app-grid"><div class="app-card"><h3>' + d.priorities + '</h3><div class="record"><i class="risk-dot"></i><div><b>' + d.risk + '</b><span>' + d.impact + '</span></div></div><div class="record"><i></i><div><b>' + d.other + '</b><span>' + d.otherDetail + '</span></div></div></div>'
    + '<div class="app-card"><h3>' + d.trend + '</h3><div class="chart" aria-hidden="true">' + d.weeks.map(week => '<div><i></i><small>' + week + '</small></div>').join('') + '</div></div></div>',
    '<div class="app-heading"><strong>' + d.task + '</strong><span>' + d.caseId + '</span></div><div class="app-card"><h3>' + d.question + '</h3><p>' + d.analysis + '</p><ul class="options">' + d.options.map(s => '<li>' + s + '</li>').join('') + '</ul></div><div class="app-sources"><b>' + d.sources + '</b> · ' + d.sourceNames + '</div>',
    '<div class="app-heading"><strong>' + d.records + '</strong><span>' + d.area + '</span></div><div class="app-card"><table><thead><tr>' + d.cols.map(s => '<th scope="col">' + s + '</th>').join('') + '</tr></thead><tbody>'
    + d.rows.map(([id, subject, status], i) => '<tr><td>' + id + '</td><td>' + subject + '</td><td><span class="' + (i ? 'status neutral' : 'status') + '">' + status + '</span></td></tr>').join('') + '</tbody></table></div>'
    + '<div class="app-sources"><b>' + d.review + '</b><br>' + d.reviewDetail + '</div>',
  ];
  return '<figure class="product-demo"><div class="demo-window"><div class="window-head"><span class="brand">' + mark + 'opesora</span><span class="window-dots" aria-hidden="true">···</span></div>'
    + '<div class="demo-tabs" role="tablist" aria-label="' + c.demoLabel + '">' + c.views.map((s, i) => '<button type="button" class="demo-tab" role="tab" id="view-' + i + '" aria-controls="panel-' + i + '" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : '') + '>' + s + '</button>').join('') + '</div>'
    + panels.map((s, i) => '<div class="demo-panel" id="panel-' + i + '" role="tabpanel" aria-labelledby="view-' + i + '" tabindex="0"' + (i ? ' hidden' : '') + '>' + s + '</div>').join('')
    + '</div><figcaption>' + c.concept + '</figcaption></figure>';
}

function page(lang, c) {
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#101829">
  <title>${escape(c.title)}</title>
  <meta name="description" content="${escape(c.description)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Opesora">
  <meta property="og:title" content="${escape(c.title)}">
  <meta property="og:description" content="${escape(c.description)}">
  <meta property="og:url" content="${domain + c.path}">
  <link rel="canonical" href="${domain + c.path}">
  <link rel="alternate" hreflang="de" href="${domain}/">
  <link rel="alternate" hreflang="en" href="${domain}/en/">
  <link rel="alternate" hreflang="x-default" href="${domain}/">
  <link rel="stylesheet" href="/assets/site.css">
  <link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
  <script defer src="/assets/site.js"></script>
</head>
<body>
  <a class="skip-link" href="#main">${c.skip}</a>
  <header id="header" class="site-header">
    <div class="container header-row">
      <a class="brand" href="${c.path}">${mark}opesora</a>
      <nav aria-label="${c.navLabel}">${c.nav.map((s, i) => '<a href="#' + sections[i] + '">' + s + '</a>').join('')}</nav>
      <a class="language" href="${c.otherPath}" hreflang="${c.otherLang}" lang="${c.otherLang}" aria-label="${c.otherLang === 'de' ? 'Deutsch' : 'English'}">${c.otherLabel} <span aria-hidden="true">↗</span></a>
    </div>
  </header>
  <main id="main">
    <section class="hero" aria-labelledby="hero-title">
      <div class="container hero-layout">
        <div class="hero-copy">
          <p class="eyebrow">${c.eyebrow}</p>
          <h1 id="hero-title">${c.hero[0]} <em>${c.hero[1]}</em></h1>
          <p class="lead">${c.lead}</p>
          <div class="buttons"><a class="button primary" href="#example">${c.demoCta} ${arrow}</a><a class="button secondary" href="#pilot">${c.pilotCta}</a></div>
        </div>
        ${demo(c)}
      </div>
    </section>
    <div class="systems">
      <div class="container systems-row"><p>${c.systemsIntro}</p><ul>${c.systems.map(s => '<li>' + escape(s) + '</li>').join('')}</ul></div>
    </div>
    <section id="product" class="section" aria-labelledby="product-title">
      <div class="container">
        <p class="eyebrow">${c.productEyebrow}</p>
        <h2 id="product-title">${c.productTitle}</h2>
        <p class="section-lead">${c.productLead}</p>
        <div class="view-grid">
          ${c.views.map((s, i) => '<article class="view-card"><div class="view-icon view-icon-' + i + '" aria-hidden="true"><i></i><i></i><i></i></div><p>' + c.actions[i] + '</p><h3>' + s + '</h3><p>' + c.cards[i] + '</p></article>').join('')}
        </div>
      </div>
    </section>
    <section class="section case" aria-labelledby="case-title">
      <div class="container case-layout">
        <div>
          <p class="eyebrow">${c.caseEyebrow}</p>
          <h2 id="case-title">${c.caseTitle}</h2>
          <p class="section-lead">${c.caseLead}</p>
          <div class="trail"><h3>${c.trailTitle}</h3><ul>${c.trail.map(s => '<li>' + s + '</li>').join('')}</ul></div>
        </div>
        <ol class="case-steps">
          ${c.caseSteps.map(([title, detail], i) => '<li><span aria-hidden="true">0' + (i + 1) + '</span><div><h3>' + title + '</h3><p>' + detail + '</p></div></li>').join('')}
        </ol>
      </div>
    </section>
    <section id="example" class="section" aria-labelledby="examples-title">
      <div class="container">
        <h2 id="examples-title">${c.examplesTitle}</h2>
        <div class="example-grid">
          ${c.examples.map(([area, title, detail]) => '<article class="view-card"><p>' + escape(area) + '</p><h3>' + title + '</h3><p>' + detail + '</p></article>').join('')}
        </div>
      </div>
    </section>
    <section class="section case" aria-labelledby="control-title">
      <div class="container">
        <h2 id="control-title">${c.controlTitle}</h2>
        <div class="view-grid">
          ${c.controls.map(([title, detail]) => '<article class="view-card"><h3>' + title + '</h3><p>' + detail + '</p></article>').join('')}
        </div>
      </div>
    </section>
    <section id="pilot" class="section pilot" aria-labelledby="pilot-title">
      <div class="container">
        <h2 id="pilot-title">${c.pilotTitle}</h2>
        <p class="section-lead">${c.pilotLead}</p>
        <div class="pilot-grid">${c.pilots.map(([title, detail]) => '<article><h3>' + title + '</h3><p>' + detail + '</p></article>').join('')}</div>
        <details><summary>${c.pilotExpand}</summary><p>${c.pilotDetails}</p></details>
      </div>
    </section>
  </main>
  <footer id="footer"><div class="container footer-row"><a class="brand" href="${c.path}">${mark}opesora</a><p>${c.foot}</p><a class="language" href="${c.otherPath}" hreflang="${c.otherLang}" lang="${c.otherLang}">${c.otherLang === 'de' ? 'Deutsch' : 'English'} ${arrow}</a></div></footer>
</body>
</html>
`;
}

await mkdir(new URL('en/', root), { recursive: true });
await cp(new URL('./public/', import.meta.url), root, { recursive: true });
await Promise.all([
  writeFile(new URL('index.html', root), page('de', copy.de)),
  writeFile(new URL('en/index.html', root), page('en', copy.en)),
]);
