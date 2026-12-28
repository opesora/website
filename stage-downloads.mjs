// Takes the finished packages of Desktop Lite into downloads/ and lists them in src/downloads.json.
// Usage: node stage-downloads.mjs D:/path/to/desktop-lite
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const repo = process.argv[2];
if (!repo) throw new Error('Name the folder of the Desktop Lite repository.');
const { version } = JSON.parse(readFileSync(join(repo, 'apps/desktop/tauri.conf.json'), 'utf8'));
const packages = [
  ['windows', `target/pilot/Desktop-Lite-${version}-Setup.exe`],
  ['linux', `target/packages/Desktop-Lite-${version}-Linux-x64.deb`],
  ['linux', `target/packages/Desktop-Lite-${version}-Linux-x64.rpm`],
  ['mac', `target/packages/Desktop-Lite-${version}-macOS.dmg`],
];
// Cloudflare serves files up to 25 MiB from a website.
const max = 25 * 1024 * 1024;
const folder = new URL('./downloads/', import.meta.url);
rmSync(folder, { recursive: true, force: true });
mkdirSync(folder);
const files = [];
for (const [system, path] of packages) {
  const from = join(repo, path);
  const name = path.split('/').pop();
  if (!existsSync(from)) { console.warn(`Not built: ${name}`); continue; }
  const bytes = readFileSync(from);
  if (bytes.length > max) { console.warn(`Too large for the website: ${name}, ${(bytes.length / 1048576).toFixed(1)} MiB`); continue; }
  copyFileSync(from, new URL(name, folder));
  files.push({ system, name, size: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') });
}
copyFileSync(join(repo, 'LICENSE.txt'), new URL('./src/legal/LICENSE.txt', import.meta.url));
writeFileSync(new URL('./src/downloads.json', import.meta.url), JSON.stringify({ version, files }, null, 2) + '\n');
console.log(files.map((f) => `${f.name}  ${f.size}  ${f.sha256}`).join('\n'));
