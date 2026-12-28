// Turns the Markdown in src/guides into pages. README.md of a guide gives the parts and their order.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { posix } from 'node:path';
import { domain } from './site.mjs';
import { Marked, Renderer } from './vendor/marked/marked.mjs';

const folder = (product) => new URL(`./guides/${product}/`, import.meta.url);
const read = (product, file) => readFileSync(new URL(file, folder(product)), 'utf8').replaceAll('\r', '');
const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[`*]/g, '');
const anchor = (s) => plain(s).trim().toLowerCase().replaceAll(' ', '-').replace(/[^\p{L}\p{N}_-]/gu, '');
const slug = (file) => (file.startsWith('guide/') ? file.slice(6, -3) : `reference/${posix.basename(file, '.md')}`);

// "guide/x.md" is a chapter, every other file is a reference page.
export function guide(product, base) {
  const all = readdirSync(folder(product), { recursive: true }).map((f) => f.replaceAll('\\', '/')).filter((f) => f.endsWith('.md'));
  const address = (file) => (file === 'guide/README.md' ? base : `${base}${slug(file)}/`);
  const [head, ...sections] = read(product, 'guide/README.md').split(/^## /m);
  const parts = sections.map((section) => {
    const [title] = section.split('\n', 1);
    const items = [...section.matchAll(/^(?:-|\d+\.) \[(.+?)\]\((.+?\.md)\)(?:: (.*))?$/gm)]
      .map(([, label, href, purpose]) => ({ file: posix.join('guide', href), title: label, purpose }))
      .filter((item) => all.includes(item.file));
    return { title, items };
  }).filter((part) => part.items.length);

  // Reference pages that only other pages link to come last.
  const listed = new Set(parts.flatMap((part) => part.items.map((item) => item.file)).concat('guide/README.md'));
  for (const file of all.filter((f) => !listed.has(f))) {
    if (file.startsWith('guide/')) throw new Error(`${product}: README.md does not list ${file}`);
    parts.at(-1).items.push({ file, title: read(product, file).match(/^# (.+)/)[1] });
  }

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
        return `${this.parser.parseInline(token.tokens)} (not written yet)`;
      }
      return Renderer.prototype.link.call(this, { ...token, href: address(target) + (fragment ? `#${fragment}` : '') });
    };
    renderer.image = (token) => {
      const name = posix.basename(token.href);
      const png = new URL(`../public/assets/guides/${product}/${name}`, import.meta.url);
      if (!existsSync(png)) throw new Error(`${product}/${file}: ${token.href} is missing`);
      const b = readFileSync(png);
      const alt = token.text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
      return `<img src="/assets/guides/${product}/${name}" width="${b.readUInt32BE(16)}" height="${b.readUInt32BE(20)}" alt="${alt}" loading="lazy">`;
    };
    renderer.table = function (token) {
      return `<div class="scroll" tabindex="0">${Renderer.prototype.table.call(this, token)}</div>`;
    };
    return { html: new Marked({ renderer }).parse(source, { async: false }), headings };
  };

  // The same page as Markdown for assistants and other programs. Links lead to the Markdown pages.
  const markdown = (file, source) => source
    .replace(/(!?)\[([^\]]+)\]\((?!https:|mailto:|#)([^)#\s]+)(#[^)]*)?\)/g, (_, picture, text, path) => {
      if (picture) return `![${text}](${domain}/assets/guides/${product}/${posix.basename(path)})`;
      const target = posix.join(posix.dirname(file), path);
      return all.includes(target) ? `[${text}](${domain}${address(target)}index.md)` : text;
    }).trim() + '\n';

  const pages = parts.flatMap((part) => part.items.map((item) => {
    const source = read(product, item.file);
    const first = source.split(/\n{2,}/).find((block) => /^[^#!|\-`\d]/.test(block)) ?? item.title;
    return { ...item, url: address(item.file), part: part.title, description: plain(first).replace(/\s+/g, ' '), ...render(item.file, source), markdown: markdown(item.file, source) };
  }));
  const find = new Map(pages.map((page) => [page.file, page]));
  const [title] = head.match(/^# (.+)/).slice(1);
  return {
    product, base, title, pages,
    intro: render('guide/README.md', head.replace(/^# .+/, '')).html,
    markdown: `${markdown('guide/README.md', head)}${parts.map((part) => `\n## ${part.title}\n\n${part.items
      .map(({ file, title: label, purpose }) => `- [${label}](${domain}${address(file)}index.md)${purpose ? `: ${purpose}` : ''}`).join('\n')}\n`).join('')}`,
    parts: parts.map((part) => ({ title: part.title, pages: part.items.map((item) => find.get(item.file)) })),
  };
}
