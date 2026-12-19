// Simulation d'un élève : il répond juste (ou se trompe un jour sur deux) et revient quand l'application le demande.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkItem } from '../src/engine/grading.js';
import { recordAnswer, notionStatus, emptyState } from '../src/engine/progress.js';
import { buildSession } from '../src/engine/planner.js';

const here = dirname(fileURLToPath(import.meta.url));
function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.json') ? [p] : [];
  });
}
const notions = walk(join(here, '..', 'src', 'data', 'notions')).map((p) => JSON.parse(readFileSync(p, 'utf8')));

/** Réponse de référence d'un item, ou une réponse volontairement fausse. */
function answerFor(item, wrong) {
  if (item.kind === 'auto') return item.criteres.map((c) => (wrong ? false : c.requis));
  if (item.kind === 'grille') return wrong ? 'je ne sais pas' : item.modele;
  if (wrong) return item.kind === 'qcm' ? item.options.find((o) => o !== item.reponse) : 'zzz';
  return item.reponse;
}

function simulate(notion, { wrongEvery = 0 } = {}) {
  let state = emptyState();
  let day = 1000;
  let answers = 0;
  let wrongs = 0;
  for (let guard = 0; guard < 500; guard++) {
    const plan = buildSession(notion, state, day, { rng: () => 0.5 });
    if (plan.mastered) return { day, state, answers, wrongs };
    if (!plan.items.length) {
      assert.ok(plan.waitUntil, `${notion.id} : bloqué sans date de reprise au jour ${day}`);
      day = plan.waitUntil;
      continue;
    }
    for (const item of plan.items) {
      answers++;
      const wrong = wrongEvery > 0 && answers % wrongEvery === 0;
      if (wrong) wrongs++;
      const ok = checkItem(item, answerFor(item, wrong)).ok;
      assert.equal(ok, !wrong, `${item.id} : correction inattendue`);
      state = recordAnswer(state, notion, item, ok, day);
    }
    day++;
  }
  throw new Error(`${notion.id} : pas maîtrisée après 500 itérations`);
}

for (const n of notions) {
  test(`simulation réussie : ${n.id} atteint « maîtrisée »`, () => {
    const r = simulate(n);
    assert.equal(notionStatus(r.state, n), 'maitrisee');
    const days = r.day - 1000;
    console.log(`  ${n.id} : ${days} jours, ${r.answers} réponses`);
    assert.ok(days >= 14, 'la vérification différée impose au moins 14 jours');
  });
}

test('simulation avec erreurs régulières : la notion reste atteignable', () => {
  const r = simulate(notions.find((n) => n.id === 'reseaux.adresse_reseau_ipv4'), { wrongEvery: 4 });
  assert.equal(notionStatus(r.state, notions.find((n) => n.id === 'reseaux.adresse_reseau_ipv4')), 'maitrisee');
  assert.ok(r.wrongs > 0);
});
