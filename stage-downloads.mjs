// Collects the finished programs for a release of github.com/opesora/dist and lists them in src/downloads.json.
// Usage: node stage-downloads.mjs --lite D:/path/to/desktop-lite --press D:/path/to/press
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';

const { values: repos } = parseArgs({ options: { lite: { type: 'string' }, press: { type: 'string' } } });
if (!repos.lite && !repos.press) throw new Error('Name the folder of a repository with --lite or --press.');
const read = (...path) => readFileSync(join(...path), 'utf8');
const products = {
  lite: (repo) => {
    const { version } = JSON.parse(read(repo, 'apps/desktop/tauri.conf.json'));
    return { version, tag: `desktop-lite-v${version}`, packages: [
      ['windows', `target/pilot/Desktop-Lite-${version}-Setup.exe`],
      ['linux', `target/packages/Desktop-Lite-${version}-Linux-x64.deb`],
      ['linux', `target/packages/Desktop-Lite-${version}-Linux-x64.rpm`],
      ['mac', `target/packages/Desktop-Lite-${version}-macOS.dmg`],
    ] };
  },
  // The Mac archives are left out until they have been tried on a Mac.
  press: (repo) => {
    const version = read(repo, 'scripts/release').match(/^version=(\S+)/m)[1];
    return { version, tag: `press-v${version}`, packages: [
      ['windows', `dist/release/${version}/press-${version}-windows-amd64.zip`],
      ['linux', `dist/release/${version}/press-${version}-linux-amd64.tar.gz`],
      ['linux', `dist/release/${version}/press-${version}-linux-arm64.tar.gz`],
    ] };
  },
};
const list = new URL('./src/downloads.json', import.meta.url);
const all = existsSync(list) ? JSON.parse(readFileSync(list, 'utf8')) : {};
for (const [key, repo] of Object.entries(repos)) {
  const { version, tag, packages } = products[key](repo);
  const folder = new URL(`./downloads/${key}/`, import.meta.url);
  rmSync(folder, { recursive: true, force: true });
  mkdirSync(folder, { recursive: true });
  const files = [];
  for (const [system, path] of packages) {
    const from = join(repo, path);
    const name = path.split('/').pop();
    if (!existsSync(from)) { console.warn(`Not built: ${name}`); continue; }
    copyFileSync(from, new URL(name, folder));
    const bytes = readFileSync(from);
    files.push({ system, name, size: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') });
  }
  writeFileSync(new URL('SHA256SUMS', folder), files.map((f) => `${f.sha256} *${f.name}\n`).join(''));
  all[key] = { version, tag, files };
  console.log(`${tag}\n${files.map((f) => `  ${f.name}  ${f.size}  ${f.sha256}`).join('\n')}`);
}
writeFileSync(list, JSON.stringify(all, null, 2) + '\n');
