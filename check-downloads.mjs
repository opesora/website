// Downloads every program that the website offers and compares it with src/downloads.json.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const all = JSON.parse(readFileSync(new URL('./src/downloads.json', import.meta.url), 'utf8'));
await Promise.all(Object.values(all).flatMap(({ tag, files }) => files.map(async ({ name, size, sha256 }) => {
  const answer = await fetch(`https://github.com/opesora/dist/releases/download/${tag}/${name}`);
  const bytes = Buffer.from(await answer.arrayBuffer());
  const same = answer.ok && bytes.length === size && createHash('sha256').update(bytes).digest('hex') === sha256;
  console.log(`${same ? 'ok     ' : 'DIFFERS'} ${name} (HTTP ${answer.status})`);
  if (!same) process.exitCode = 1;
})));
