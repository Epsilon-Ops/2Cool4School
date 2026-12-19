import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalize, parseNumber, checkText, checkNumber, checkGrille, checkAuto, checkItem } from '../src/engine/grading.js';
import { recordAnswer, notionStatus, notionProgress, emptyState, isValidState } from '../src/engine/progress.js';
import { buildSession } from '../src/engine/planner.js';
import { saveState, loadState, exportState, importState, STORAGE_KEY } from '../src/engine/storage.js';
import { validateAll, validateNotion } from '../src/engine/schema.js';
import { RULES } from '../src/engine/levels.js';

const here = dirname(fileURLToPath(import.meta.url));
function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.json') ? [p] : [];
  });
}
const notions = walk(join(here, '..', 'src', 'data', 'notions')).map((p) => JSON.parse(readFileSync(p, 'utf8')));
const byId = Object.fromEntries(notions.map((n) => [n.id, n]));
const D = 100; // jour de départ arbitraire

test('les six notions passent le validateur', () => {
  const errors = validateAll(notions).flatMap((r) => r.errors);
  assert.deepEqual(errors, []);
  assert.equal(notions.length, 6);
});

test('chaque réponse de référence est acceptée par son propre correcteur', () => {
  for (const n of notions) {
    for (const item of n.items) {
      let r;
      if (item.kind === 'grille') r = checkItem(item, item.modele);
      else if (item.kind === 'auto') r = checkItem(item, item.criteres.map((c) => c.requis));
      else r = checkItem(item, item.reponse);
      assert.equal(r.ok, true, `${item.id} : ${JSON.stringify(r)}`);
    }
  }
});

test('normalisation : accents, apostrophes, casse', () => {
  assert.equal(normalize('Déclaration des droits de l’homme'), normalize("declaration des droits de l'homme"));
  assert.equal(normalize('ŒUF'), 'oeuf');
  assert.equal(normalize('−5'), '-5');
});

test('lecture des nombres : décimal, virgule, fraction, pourcentage, unité', () => {
  assert.equal(parseNumber('0,75'), 0.75);
  assert.equal(parseNumber('3/4'), 0.75);
  assert.equal(parseNumber(' 25 % '), 25);
  assert.equal(parseNumber('15 km'), 15);
  assert.equal(parseNumber('−1'), -1);
  assert.equal(parseNumber('3/0'), null);
  assert.equal(parseNumber('abc'), null);
});

test('réponse texte : variantes acceptées, réponse vide refusée', () => {
  const item = { reponse: 'Louis XVI', accepts: ['Louis 16'] };
  assert.equal(checkText(item, 'louis xvi').ok, true);
  assert.equal(checkText(item, 'Louis 16').ok, true);
  assert.equal(checkText(item, '   ').ok, false);
  assert.equal(checkText(item, 'Louis XV').ok, false);
});

test('calcul : tolérance et fraction équivalente à une décimale', () => {
  assert.equal(checkNumber({ reponse: '3/2' }, '1,5').ok, true);
  assert.equal(checkNumber({ reponse: 10 }, '10.0').ok, true);
  assert.equal(checkNumber({ reponse: 10 }, '11').ok, false);
});

test('grille : notions manquantes et termes interdits signalés', () => {
  const item = { requis: [['denominateur', 'dénominateur'], ['parts', 'taille']], interdits: ['2/7'] };
  const r1 = checkGrille(item, 'Les parts ont une taille différente.');
  assert.equal(r1.ok, false);
  assert.deepEqual(r1.missing, ['denominateur']);
  const r2 = checkGrille(item, 'Dénominateur commun et parts de même taille : 2/7 serait faux.');
  assert.equal(r2.ok, false);
  assert.deepEqual(r2.forbidden, ['2/7']);
  assert.equal(checkGrille(item, 'Il faut un dénominateur commun, car les parts ont une taille fixe.').ok, true);
});

test('auto-déclaration : tous les critères requis doivent être cochés', () => {
  const item = { criteres: [{ texte: 'A', requis: true }, { texte: 'B', requis: true }, { texte: 'C', requis: false }] };
  assert.equal(checkAuto(item, [true, true, false]).ok, true);
  assert.equal(checkAuto(item, [true, false, true]).ok, false);
  assert.deepEqual(checkAuto(item, [true, false, true]).missing, ['B']);
});

test('progression : une seule réussite compte par jour pour un niveau', () => {
  const n = byId['mat.fractions_addition'];
  const it = n.items.find((i) => i.niveau === 'reconnaitre');
  let s = emptyState();
  s = recordAnswer(s, n, it, true, D);
  s = recordAnswer(s, n, it, true, D);
  s = recordAnswer(s, n, it, true, D);
  assert.equal(s.notions[n.id].days.reconnaitre.length, 1);
  assert.equal(s.notions[n.id].acquired.reconnaitre, undefined);
});

test('progression : un niveau est validé après le nombre requis de jours distincts', () => {
  const n = byId['mat.fractions_addition'];
  const it = n.items.find((i) => i.niveau === 'reconnaitre');
  let s = emptyState();
  for (let k = 0; k < RULES.daysRequired.reconnaitre; k++) s = recordAnswer(s, n, it, true, D + k);
  assert.equal(s.notions[n.id].acquired.reconnaitre, D + RULES.daysRequired.reconnaitre - 1);
});

test('progression : vérification différée seulement après le délai', () => {
  const n = byId['mat.fractions_addition'];
  const it = n.items.find((i) => i.niveau === 'reconnaitre');
  let s = emptyState();
  for (let k = 0; k < 3; k++) s = recordAnswer(s, n, it, true, D + k);
  const acquired = s.notions[n.id].acquired.reconnaitre;
  s = recordAnswer(s, n, it, true, acquired + RULES.delayDays - 1);
  assert.equal(s.notions[n.id].recheck.reconnaitre, undefined);
  s = recordAnswer(s, n, it, true, acquired + RULES.delayDays);
  assert.equal(s.notions[n.id].recheck.reconnaitre, acquired + RULES.delayDays);
});

test('progression : une erreur ne retire rien et est comptée', () => {
  const n = byId['mat.fractions_addition'];
  const it = n.items[0];
  const s = recordAnswer(emptyState(), n, it, false, D);
  assert.equal(s.notions[n.id].fails[it.niveau], 1);
  assert.equal(s.notions[n.id].days[it.niveau], undefined);
});

test('progression : l’entrée d’origine n’est jamais modifiée', () => {
  const n = byId['cui.reduction_fond'];
  const before = emptyState();
  const snapshot = JSON.stringify(before);
  recordAnswer(before, n, n.items[0], true, D);
  assert.equal(JSON.stringify(before), snapshot);
});

test('statut et pourcentage : nouvelle, en cours, acquise, maîtrisée', () => {
  const n = byId['his.revolution_1789'];
  let s = emptyState();
  assert.equal(notionStatus(s, n), 'nouvelle');
  assert.equal(notionProgress(s, n), 0);
  // valider les quatre niveaux, puis vérifier après le délai
  let day = D;
  for (const level of ['reconnaitre', 'rappeler', 'expliquer', 'appliquer']) {
    const item = n.items.find((i) => i.niveau === level);
    for (let k = 0; k < RULES.daysRequired[level]; k++) s = recordAnswer(s, n, item, true, day++);
  }
  assert.equal(notionStatus(s, n), 'acquise');
  const latest = day + RULES.delayDays;
  for (const level of ['reconnaitre', 'rappeler', 'expliquer', 'appliquer']) {
    const item = n.items.find((i) => i.niveau === level);
    s = recordAnswer(s, n, item, true, latest);
  }
  assert.equal(notionStatus(s, n), 'maitrisee');
  assert.equal(notionProgress(s, n), 100);
});

test('planification : une notion neuve propose le premier niveau uniquement', () => {
  const n = byId['reseaux.adresse_reseau_ipv4'];
  const plan = buildSession(n, emptyState(), D, { rng: () => 0.5 });
  assert.ok(plan.items.length > 0);
  assert.ok(plan.items.every((i) => i.niveau === 'reconnaitre'));
  assert.equal(plan.waitUntil, null);
});

test('planification : taille de session respectée, pas plus d’items que demandé', () => {
  const n = byId['english.present_3e_personne'];
  const plan = buildSession(n, emptyState(), D, { size: 2 });
  assert.equal(plan.items.length, 2);
});

test('planification : les vérifications dues passent en premier, les autres attendent', () => {
  const n = byId['mat.fractions_addition'];
  const reco = n.items.find((i) => i.niveau === 'reconnaitre');
  let s = emptyState();
  for (let k = 0; k < 3; k++) s = recordAnswer(s, n, reco, true, D + k);
  // Le niveau 1 est validé : on attend la vérification, les niveaux suivants sont actifs.
  const dueDay = D + 2 + RULES.delayDays;
  const planEarly = buildSession(n, s, D + 3, { rng: () => 0.5 });
  assert.ok(planEarly.items.every((i) => i.niveau === 'rappeler'));
  const planDue = buildSession(n, s, dueDay, { rng: () => 0.5 });
  assert.equal(planDue.items[0].niveau, 'reconnaitre');
});

test('planification : items vus récemment placés après les autres', () => {
  const n = byId['cui.reduction_fond'];
  const s = recordAnswer(emptyState(), n, n.items[0], true, D);
  const plan = buildSession(n, s, D, { size: 3, rng: () => 0.5 });
  assert.notEqual(plan.items[0].id, n.items[0].id);
});

test('stockage : sauvegarde et relecture', () => {
  const store = new Map();
  const fake = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  const n = byId['english.present_3e_personne'];
  const s = recordAnswer(emptyState(), n, n.items[0], true, D);
  assert.equal(saveState(s, fake).ok, true);
  const r = loadState(fake);
  assert.equal(r.error, null);
  assert.deepEqual(r.state, s);
});

test('stockage : quota dépassé annoncé, jamais silencieux', () => {
  const full = { setItem: () => { throw Object.assign(new Error('full'), { name: 'QuotaExceededError' }); } };
  const r = saveState(emptyState(), full);
  assert.equal(r.ok, false);
  assert.match(r.error, /QuotaExceededError/);
});

test('stockage : progression illisible mise de côté, jamais écrasée sans trace', () => {
  const store = new Map([[STORAGE_KEY, '{"v":99}']]);
  const fake = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  const r = loadState(fake);
  assert.match(r.error, /illisible/);
  assert.equal(store.get('c4s-beta:backup'), '{"v":99}');
});

test('export et import : aller-retour, rejet d’un autre format', () => {
  const n = byId['his.revolution_1789'];
  const s = recordAnswer(emptyState(), n, n.items[0], true, D);
  const text = exportState(s, new Date('2026-12-10T00:00:00Z'));
  const back = importState(text);
  assert.equal(back.error, null);
  assert.deepEqual(back.state, s);
  assert.match(importState('{"format":"autre"}').error, /pas une sauvegarde/);
  assert.match(importState('pas du json').error, /illisible/);
  assert.equal(isValidState(back.state), true);
});

test('validateur : refuse une notion incomplète, un type non supporté, un prérequis absent', () => {
  const base = structuredClone(byId['cui.reduction_fond']);
  const bad = structuredClone(base);
  bad.items[0].options = ['une seule'];
  bad.items.push({ id: `${base.id}.s1`, niveau: 'appliquer', kind: 'simulation', enonce: 'x', explication: 'x' });
  bad.prerequis = ['inexistant.notion'];
  const errs = validateNotion(bad, new Set(notions.map((n) => n.id))).errors.join('\n');
  assert.match(errs, /3 options/);
  assert.match(errs, /simulation : pas encore supportée/);
  assert.match(errs, /prérequis inexistant/);
});

test('validateur : refuse un cycle de prérequis', () => {
  const a = { ...structuredClone(byId['mat.fractions_addition']), id: 'x.a', prerequis: ['x.b'] };
  const b = { ...structuredClone(byId['mat.fractions_addition']), id: 'x.b', prerequis: ['x.a'] };
  const report = validateAll([a, b]);
  assert.ok(report.some((r) => r.errors.some((e) => /cycle/.test(e))));
});
