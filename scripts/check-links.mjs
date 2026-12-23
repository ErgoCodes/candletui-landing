// Comprueba que cada enlace interno del sitio generado (y su ancla) existe.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const pages = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
const cache = new Map();
const read = (f) => cache.get(f) ?? cache.set(f, readFileSync(f, 'utf8')).get(f);
const bad = new Set();
let count = 0;

for (const page of pages) {
  for (const [, url] of read(join(dist, page)).matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    if (/^([a-z]+:|\/\/)/i.test(url)) continue;
    const [path, hash] = url.split('#');
    let file = join(dist, path ? decodeURI(path) : page);
    if (path.endsWith('/')) file = join(file, 'index.html');
    count++;
    if (!existsSync(file)) bad.add(`${page}: ${url}`);
    else if (hash && !read(file).includes(`id="${decodeURIComponent(hash)}"`)) bad.add(`${page}: ${url} (ancla)`);
  }
}
console.log(`${count} enlaces internos en ${pages.length} páginas, ${bad.size} rotos`);
for (const b of bad) console.log(' ', b);
process.exit(bad.size || !pages.length ? 1 : 0);
