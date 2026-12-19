// Valide toutes les notions de src/data/notions. Sortie non nulle en cas d'erreur.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateAll } from '../src/engine/schema.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'notions');
function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.json') ? [p] : [];
  });
}
const notions = walk(root).map((p) => JSON.parse(readFileSync(p, 'utf8')));
const report = validateAll(notions);
let errors = 0;
for (const r of report) {
  for (const e of r.errors) console.log(`ERREUR  ${r.id} : ${e}`);
  for (const w of r.warnings) console.log(`info    ${r.id} : ${w}`);
  errors += r.errors.length;
}
console.log(`\n${notions.length} notion(s), ${errors} erreur(s).`);
process.exit(errors ? 1 : 0);
