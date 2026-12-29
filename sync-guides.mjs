// Copies the user guides from the two product repositories into src/guides, so that
// this website builds on its own. Run it when a guide has changed, then read the diff.
//
//   node sync-guides.mjs --press D:/path/to/press --lite D:/path/to/desktop-lite
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./', import.meta.url));
const from = (name) => process.argv[process.argv.indexOf(`--${name}`) + 1];

// Developer documents that the website does not publish. A link to one is removed with its text.
// A translation adds that the page is in English.
const skipped = /[ \t]*\[[^\]]+\]\((?:\.\.\/)*(?:plugins\/README\.md|releases\/[^)]+)\)(?: \((?:Englisch|Engels|англійською)\))?/g;
const references = ['install', 'accounts', 'admin', 'import', 'multisite', 'cli', 'mcp', 'plugins/newsletter', 'plugins/google', 'plugins/assistant'];

async function copy(product, docs, files) {
  const target = join(root, 'src/guides', product);
  const pictures = join(root, 'public/assets/guides', product);
  await rm(target, { recursive: true, force: true });
  await rm(pictures, { recursive: true, force: true });
  await mkdir(pictures, { recursive: true });
  let chapters = 0;
  for (const [source, name] of files) {
    const text = (await readFile(join(docs, source), 'utf8')).replaceAll('\r', '');
    if (text.includes('<!-- stub:')) continue;
    // guide/de/x.md is a translation and has its own pictures.
    const language = name.match(/^guide\/([a-z]{2})\//)?.[1] ?? '';
    for (const [, picture] of text.matchAll(/!\[[^\]]*\]\(images\/([\w-]+\.png)\)/g)) {
      await mkdir(join(pictures, language), { recursive: true });
      await cp(join(docs, posix.dirname(source), 'images', picture), join(pictures, language, picture));
    }
    await mkdir(join(target, posix.dirname(name)), { recursive: true });
    await writeFile(join(target, name), text.replace(skipped, ''));
    chapters++;
  }
  console.log(`${product}: ${chapters} pages, ${files.length - chapters} not written yet`);
}
const markdown = async (folder) => (await readdir(folder)).filter((f) => f.endsWith('.md'));

if (process.argv.includes('--press')) {
  const docs = join(from('press'), 'docs');
  await copy('press', docs, [
    ...(await Promise.all(['', 'de/', 'uk/', 'nl/'].map(async (language) => (await markdown(join(docs, 'guide', language)))
      .map((f) => [`guide/${language}${f}`, `guide/${language}${f}`])))).flat(),
    ...['', 'de/', 'uk/', 'nl/'].flatMap((language) => references.map((f) => [`${language}${f}.md`, `${language}${f}.md`])),
  ]);
}
if (process.argv.includes('--lite')) {
  const docs = join(from('lite'), 'docs/guide');
  if (!existsSync(join(docs, 'en'))) throw new Error(`No guide in ${docs}`);
  // A language without a folder has no translation yet.
  const languages = ['en', 'de', 'uk', 'nl'].filter((language) => existsSync(join(docs, language)));
  await copy('lite', docs, (await Promise.all(languages.map(async (language) => (await markdown(join(docs, language)))
    .map((f) => [`${language}/${f}`, `guide/${language === 'en' ? '' : `${language}/`}${f}`])))).flat());
}
