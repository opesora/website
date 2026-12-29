// Turns the Markdown in src/guides into pages. README.md of a guide gives the parts and their order.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { posix } from 'node:path';
import { domain } from './site.mjs';
import { Marked, Renderer } from './vendor/marked/marked.mjs';

const folder = (product) => new URL(`./guides/${product}/`, import.meta.url);
const read = (product, file) => readFileSync(new URL(file, folder(product)), 'utf8').replaceAll('\r', '');
const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[`*]/g, '');
const anchor = (s) => plain(s).trim().toLowerCase().replaceAll(' ', '-').replace(/[^\p{L}\p{N}_-]/gu, '');
const slug = (file) => (file.startsWith('guide/') ? posix.basename(file, '.md') : `reference/${posix.basename(file, '.md')}`);
const exists = (product, home) => existsSync(new URL(`${home}/README.md`, folder(product)));

const language = (file) => file.match(/^(?:guide\/)?(de|nl|uk)\//)?.[1] ?? 'en';

// "guide/x.md" is an English chapter and "guide/de/x.md" its translation. Every other file is a reference page:
// "x.md" in English, "de/x.md" in German. A translated guide links to the English page where it has no own one.
// `english` is the address of the English guide, `mark` the note behind such a link,
// `unwritten` the note behind a chapter that is not written yet. Returns nothing when the guide has no translation into `lang`.
export function guide(product, lang, base, english, mark, unwritten) {
  const home = lang === 'en' ? 'guide' : `guide/${lang}`;
  if (!exists(product, home)) return null;
  const reference = (file) => !file.startsWith('guide/');
  const all = readdirSync(folder(product), { recursive: true }).map((f) => f.replaceAll('\\', '/'))
    .filter((f) => f.endsWith('.md') && (language(f) === lang || (language(f) === 'en' && reference(f))));
  const foreign = (file) => language(file) !== lang;
  const address = (file) => (file === `${home}/README.md` ? base : `${foreign(file) ? english : base}${slug(file)}/`);
  const [head, ...sections] = read(product, `${home}/README.md`).split(/^## /m);
  const parts = sections.map((section) => {
    const [title] = section.split('\n', 1);
    const found = [...section.matchAll(/^(?:-|\d+\.) \[(.+?)\]\((.+?\.md)\)(?:: (.*))?$/gm)]
      .map(([, label, href, purpose]) => ({ file: posix.join(home, href), title: label, purpose }))
      .filter((item) => all.includes(item.file));
    return { title, items: found.filter((item) => !foreign(item.file)), links: found.filter((item) => foreign(item.file)) };
  }).filter((part) => part.items.length || part.links.length);

  // Reference pages that only other pages link to come last.
  const listed = new Set(parts.flatMap((part) => part.items.map((item) => item.file)).concat(`${home}/README.md`));
  for (const file of all.filter((f) => !listed.has(f) && !foreign(f))) {
    if (file.startsWith('guide/')) throw new Error(`${product}: README.md does not list ${file}`);
    parts.at(-1).items.push({ file, title: read(product, file).match(/^# (.+)/)[1] });
  }

  const pictures = `/assets/guides/${product}/${lang === 'en' ? '' : `${lang}/`}`;
  const render = (file, source) => {
    const headings = [];
    const seen = new Map();
    const renderer = new Renderer();
    renderer.html = ({ text }) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
    renderer.heading = function ({ tokens, depth, text }) {
      const count = seen.get(anchor(text)) ?? 0;
      seen.set(anchor(text), count + 1);
      const id = anchor(text) + (count ? `-${count}` : '');
      if (depth === 2) headings.push([id, plain(text)]);
      return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
    };
    renderer.link = function (token) {
      if (/^(https:|mailto:|#)/.test(token.href)) return Renderer.prototype.link.call(this, token);
      const [path, fragment] = token.href.split('#');
      const target = posix.join(posix.dirname(file), path);
      if (!all.includes(target)) {
        if (product !== 'lite') throw new Error(`${product}/${file} links to ${token.href}, which is not published`);
        return `${this.parser.parseInline(token.tokens)} (${unwritten})`;
      }
      const link = Renderer.prototype.link.call(this, { ...token, href: address(target) + (fragment ? `#${fragment}` : '') });
      return foreign(target) ? link.replace('<a ', '<a hreflang="en" ') + ` (${mark})` : link;
    };
    renderer.image = (token) => {
      const name = posix.basename(token.href);
      const png = new URL(`../public${pictures}${name}`, import.meta.url);
      if (!existsSync(png)) throw new Error(`${product}/${file}: ${token.href} is missing`);
      const b = readFileSync(png);
      const alt = token.text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
      return `<img src="${pictures}${name}" width="${b.readUInt32BE(16)}" height="${b.readUInt32BE(20)}" alt="${alt}" loading="lazy">`;
    };
    renderer.table = function (token) {
      return `<div class="scroll" tabindex="0">${Renderer.prototype.table.call(this, token)}</div>`;
    };
    return { html: new Marked({ renderer }).parse(source, { async: false }), headings };
  };

  // The same page as Markdown for assistants and other programs. Links lead to the Markdown pages.
  const markdown = (file, source) => source
    .replace(/(!?)\[([^\]]+)\]\((?!https:|mailto:|#)([^)#\s]+)(#[^)]*)?\)/g, (_, picture, text, path) => {
      if (picture) return `![${text}](${domain}${pictures}${posix.basename(path)})`;
      const target = posix.join(posix.dirname(file), path);
      return all.includes(target) ? `[${text}](${domain}${address(target)}index.md)` : text;
    }).trim() + '\n';

  const pages = parts.flatMap((part) => part.items.map((item) => {
    const source = read(product, item.file);
    const first = source.split(/\n{2,}/).find((block) => /^[^#!|\-`\d]/.test(block)) ?? item.title;
    return { ...item, slug: slug(item.file), url: address(item.file), part: part.title, description: plain(first).replace(/\s+/g, ' '), ...render(item.file, source), markdown: markdown(item.file, source) };
  }));
  const find = new Map(pages.map((page) => [page.file, page]));
  const [title] = head.match(/^# (.+)/).slice(1);
  return {
    product, lang, base, title, pages,
    intro: render(`${home}/README.md`, head.replace(/^# .+/, '')).html,
    markdown: `${markdown(`${home}/README.md`, head)}${parts.map((part) => `\n## ${part.title}\n\n${[...part.items, ...part.links]
      .map(({ file, title: label, purpose }) => `- [${label}](${domain}${address(file)}index.md)${purpose ? `: ${purpose}` : ''}`).join('\n')}\n`).join('')}`,
    parts: parts.map((part) => ({ title: part.title, links: part.links.map((item) => ({ title: item.title, url: address(item.file) })), pages: part.items.map((item) => find.get(item.file)) })),
  };
}
