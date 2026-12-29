// Checks every page in dist: links, section links, pictures, and that no page repeats an id.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { domain } from './src/site.mjs';

const root = new URL('./dist/', import.meta.url);
const pages = new Map(readdirSync(root, { recursive: true }).filter((f) => /(index|404)\.html$/.test(f))
  .map((f) => ['/' + f.replaceAll('\\', '/').replace(/index\.html$/, ''), readFileSync(new URL(f.replaceAll('\\', '/'), root), 'utf8')]));
const ids = new Map([...pages].map(([path, html]) => [path, [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])]));
const problems = [];
let links = 0;
for (const [path, html] of pages) {
  const repeated = ids.get(path).filter((id, i, all) => all.indexOf(id) !== i);
  if (repeated.length) problems.push(`${path}: repeated id ${repeated}`);
  for (const [, data] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) JSON.parse(data);
  const picture = html.match(/og:image" content="([^"]+)"/)?.[1];
  if (!picture || !existsSync(new URL('.' + new URL(picture).pathname, root))) problems.push(`${path}: preview picture is missing`);
  if ((html.match(/<h1/g) ?? []).length !== 1) problems.push(`${path}: needs exactly one h1`);
  for (const [, value] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const link = new URL(value.replaceAll('&amp;', '&'), domain + path);
    if (link.origin !== domain) continue;
    links++;
    const page = ids.get(link.pathname);
    if (!page && (link.pathname.endsWith('/') || !existsSync(new URL('.' + link.pathname, root)))) problems.push(`${path}: ${value} does not exist`);
    else if (link.hash && !page?.includes(decodeURIComponent(link.hash.slice(1)))) problems.push(`${path}: ${value} has no such section`);
  }
}
console.log(`${pages.size} pages, ${links} links and pictures, ${problems.length} problems`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
}
