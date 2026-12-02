/**
 * Maîtrise, confiance, certification et lacunes.
 *
 * Règles (v3) :
 * - Chaque question a une maîtrise de 0 à  100 %, calculée par relecture de son journal (progress.qlog).
 * - Une bonne réponse vérifiée ajoute un crédit ; une erreur fait perdre 40 % de la maîtrise acquise.
 * - Au plus DAY_CAP bonnes réponses par jour comptent pour une même question : la maîtrise demande
 *   des révisions réparties sur plusieurs jours, pas une série d'essais le même jour.
 * - L'auto-évaluation peut faire progresser, mais plafonnée à  SELF_CAP : elle ne valide jamais seule.
 * - Une question n'est maîtrisée qu'à  100 %.
 * - Une compétence est maîtrisée (et certifiable) seulement si toutes ses questions sont à  100 %.
 * - Un cours est maîtrisé à  fond si toutes ses questions indexées sont à  100 % (voir courseProgress.js).
 */
import { nextCard } from './srs.js';
import { PRACTICE_FORMATS } from './formats.js';
import { addActivity, addJournal, dayKey, daysBetween, lastActiveBefore } from './activity.js';

export const LEVELS = [
    { min: 0, name: 'Étudiant débutant' },
    { min: 100, name: 'Étudiant initié' },
    { min: 250, name: 'Étudiant engagé' },
    { min: 500, name: 'Étudiant assidu' },
    { min: 850, name: 'Étudiant appliqué' },
    { min: 1300, name: 'Étudiant régulier' },
    { min: 1900, name: 'Étudiant confirmé' },
    { min: 2700, name: 'Étudiant autonome' },
    { min: 3700, name: 'Étudiant maîtrisant' },
    { min: 5000, name: 'Étudiant avancé' },
    { min: 6800, name: 'Étudiant supérieur' },
    { min: 9000, name: 'Étudiant spécialisé' },
    { min: 12000, name: 'Étudiant hautement qualifié' },
    { min: 16000, name: 'Érudit disciplinaire' },
    { min: 21000, name: 'Expert académique' },
    { min: 27500, name: 'Expert confirmé' },
    { min: 36000, name: 'Maîtrise disciplinaire' },
    { min: 47000, name: 'Maîtrise approfondie' },
    { min: 61000, name: 'Maîtrise supérieure' },
    { min: 80000, name: 'Éminence académique' },
    { min: 105000, name: 'Chercheur junior' },
    { min: 137500, name: 'Chercheur confirmé' },
    { min: 180000, name: 'Chercheur spécialisé' },
    { min: 235000, name: 'Chercheur expert' },
    { min: 305000, name: 'Autorité disciplinaire' },
    { min: 400000, name: 'Référence académique' },
    { min: 525000, name: 'Érudit supérieur' },
    { min: 685000, name: 'Éminence disciplinaire' },
    { min: 900000, name: 'Maître académique' },
    { min: 1200000, name: 'Grand maître académique' },
    { min: 1600000, name: 'Sommité universitaire' },
    { min: 2100000, name: 'Excellence académique' },
    { min: 2800000, name: 'Autorité universitaire' },
    { min: 3700000, name: 'Grand érudit' },
    { min: 4900000, name: 'Maître des disciplines' },
    { min: 6500000, name: 'Éminence universitaire' },
    { min: 8500000, name: 'Sommet du savoir' },
    { min: 11000000, name: 'Excellence suprême' },
    { min: 14500000, name: 'Référence scientifique' },
    { min: 19000000, name: 'Autorité scientifique' },
    { min: 25000000, name: 'Grand maître du savoir' },
    { min: 33000000, name: "Érudit d'exception" },
    { min: 43000000, name: 'Sommité scientifique' },
    { min: 56000000, name: 'Excellence absolue' },
    { min: 75000000, name: 'Maîtrise universelle' },
    { min: 100000000, name: "L'excellence incarnée" },
    { min: 150000000, name: 'Au-delà de la maîtrise' },
    { min: 250000000, name: 'Patrimoine du savoir' }, // Certification obligatoire  
];

export { PRACTICE_FORMATS };
export const kindOf = (format) => (PRACTICE_FORMATS.includes(format) ? 'practice' : 'theory');

// Conservés pour compatibilité avec les anciens imports (non utilisés par le calcul v3).
export const REFERENCE_COUNT = 8;
export const EVIDENCE_FULL = 2;

export const GAP_BELOW = 50;      // lacune : maîtrise sous ce seuil...
export const GAP_MIN_EVENTS = 3;  // ...après au moins 3 réponses
export const UNLOCK = 50;         // seuil de déblocage des compétences suivantes
// Certification : toutes les questions de la compétence à  100 %, réparties sur plusieurs jours.
export const CERT = { mastery: 100, goodDays: 3, practice: 60 };
export const MAX_LOG = 20;
export const MAX_HISTORY = 40;
export const MAX_DAYS = 60;
export const XP_WRONG = 2;        // une erreur rapporte un peu d'XP : l'effort compte
export const COMEBACK_DAYS = 7;   // retour après au moins 7 jours sans activité

/** Crédits de maîtrise par bonne réponse. */
export const CREDIT = { strong: 0.25, ok: 0.15, selfStrong: 0.08, selfOk: 0.04 };
export const DAY_CAP = 2;         // bonnes réponses comptées au plus par jour et par question
export const SELF_CAP = 0.5;      // plafond de la part auto-évaluée
export const WRONG_KEEP = 0.6;    // une erreur conserve 60 % de la maîtrise

const DAY = 86400000;
const addDay = (arr = [], day) => (arr.includes(day) ? arr : [...arr, day].slice(-MAX_DAYS));

/**
 * Valeur d'une réponse, entre 0 et 1.
 * Une auto-évaluation est plafonnée : Â« Compris Â» vaut 0,6 et Â« Presque Â» 0,3.
 */
export const SELF_VALUE = { compris: 0.6, presque: 0.3 };
export function valueOfAnswer(ok, quality, verified = true) {
  if (!ok) return 0;
  if (!verified) return quality >= 5 ? SELF_VALUE.compris : SELF_VALUE.presque;
  if (quality >= 5) return 1;
  if (quality >= 4) return 0.9;
  return 0.7;
}

/**
 * Maîtrise d'une question (0 à  1) à  partir de son journal, relu dans l'ordre chronologique.
 * Retourne null si la question n'a jamais été travaillée.
 */
export function scoreOf(events = []) {
  if (!events.length) return null;
  let verified = 0;
  let self = 0;
  let day = null;
  let dayCount = 0;
  for (const e of events) {
    if (!e.v) {
      verified *= WRONG_KEEP;
      self *= WRONG_KEEP;
      continue;
    }
    const k = dayKey(e.t);
    if (k !== day) {
      day = k;
      dayCount = 0;
    }
    if (dayCount >= DAY_CAP) continue;
    dayCount++;
    if (e.s) self += e.v >= 0.5 ? CREDIT.selfStrong : CREDIT.selfOk;
    else verified += e.v >= 0.9 ? CREDIT.strong : CREDIT.ok;
  }
  return Math.min(1, verified + Math.min(self, SELF_CAP));
}

/** Maîtrise d'une question, de 0 à  1 (0 si jamais travaillée). */
export function questionFraction(qlog = {}, qid) {
  return scoreOf(qlog[qid] ?? []) ?? 0;
}

/** Maîtrise d'une question en pourcentage entier (100 seulement si elle est vraiment à  100 %). */
export function questionPct(progress, qid) {
  return Math.floor(100 * questionFraction(progress.qlog, qid));
}

/** Vrai si la question est maîtrisée à  100 %. */
export function isQuestionMastered(progress, qid) {
  return questionFraction(progress.qlog, qid) >= 1;
}

/** Moyenne des maîtrises d'une liste de questions (0 à  1), éventuellement filtrée par nature. */
function meanFraction(questionIds, qlog, kind) {
  if (!questionIds.length) return 0;
  let sum = 0;
  for (const id of questionIds) {
    const events = (qlog[id] ?? []).filter((e) => !kind || kindOf(e.f) === kind);
    sum += scoreOf(events) ?? 0;
  }
  return sum / questionIds.length;
}

/** Niveau de maîtrise. Â« Maître Â» exige la certification. */
export function levelOf(mastery, certified = false) {
  let lvl = LEVELS[0];
  for (const l of LEVELS) if (mastery >= l.min) lvl = l;
  if (lvl.name === 'Maître' && !certified) return LEVELS[4];
  return lvl;
}

export function confidenceLabel(c) {
  if (c < 40) return 'Faible';
  if (c < 75) return 'Moyenne';
  return 'Élevée';
}

/** Une question dont la dernière réponse était fausse (pour le mode Â« reprise Â»). */
export function lastWasFailed(qlog = {}, id) {
  const events = qlog[id];
  return Boolean(events?.length) && events[events.length - 1].v === 0;
}

/** Statistiques d'une compétence à  partir de ses questions et de la progression. */
export function statsForSkill(skill, questions, progress) {
  const qlog = progress.qlog ?? {};
  const rec = progress.skills?.[skill.id] ?? {};
  const qids = questions.map((q) => q.id);
  const events = qids.reduce((n, id) => n + (qlog[id]?.length ?? 0), 0);
  const hasPractice = questions.some((q) => (q.formats ?? []).some((f) => PRACTICE_FORMATS.includes(f)));

  const fractions = qids.map((id) => questionFraction(qlog, id));
  const masteredCount = fractions.filter((f) => f >= 1).length;
  const allMastered = qids.length > 0 && masteredCount === qids.length;
  const mastery = Math.floor(100 * meanFraction(qids, qlog, null));
  const theory = Math.floor(100 * meanFraction(qids, qlog, 'theory'));
  const practice = Math.floor(100 * meanFraction(qids, qlog, 'practice'));
  const qPct = Object.fromEntries(qids.map((id, i) => [id, Math.floor(100 * fractions[i])]));

  const goodDays = rec.goodDays?.length ?? 0;
  const days = rec.days?.length ?? 0;
  const confidence = Math.round(
    100 * Math.min(1, events / 10) * (0.5 + 0.5 * Math.min(1, days / CERT.goodDays))
  );
  const certified = rec.certified ?? null;

  // Fraîcheur : temps écoulé depuis la dernière réponse sur la compétence.
  const times = qids.flatMap((id) => (qlog[id] ?? []).map((e) => e.t));
  const lastAt = times.length ? Math.max(...times) : null;
  const staleDays = lastAt ? Math.floor((Date.now() - lastAt) / DAY) : null;
  const risk = staleDays === null ? null : staleDays >= 14 ? 'Élevé' : staleDays >= 7 ? 'Moyen' : 'Faible';

  // Tendance : stagnation (5 derniers points quasi identiques) ou acquisition rapide (< 3 jours).
  const recent = (rec.history ?? []).slice(-5).map((h) => h.m);
  let trend = null;
  if (!certified && events >= 6 && recent.length === 5 && Math.max(...recent) - Math.min(...recent) <= 3 && mastery < CERT.mastery) {
    trend = 'stagnant';
  }
  if (certified && rec.history?.length && certified - rec.history[0].t < 3 * DAY) trend = 'fast';

  return {
    id: skill.id,
    qCount: qids.length,
    events,
    mastery,
    theory,
    practice,
    hasPractice,
    masteredCount,
    allMastered,
    qPct,
    confidence,
    confidenceLabel: confidenceLabel(confidence),
    level: levelOf(mastery, Boolean(certified)),
    certified,
    goodDays,
    gap: events >= GAP_MIN_EVENTS && mastery < GAP_BELOW && !certified,
    seen: rec.seen ?? 0,
    history: rec.history ?? [],
    paused: Boolean(rec.paused),
    lastAt,
    staleDays,
    risk,
    trend,
    blocks: [],
  };
}

/**
 * Statistiques de toutes les compétences, plus les lacunes et les compétences bloquantes
 * (une lacune dont dépend une compétence pas encore certifiée).
 */
export function buildStats(skills, bank, progress) {
  const bySkill = {};
  for (const q of bank) (bySkill[q.skill] ??= []).push(q);

  const byId = {};
  for (const s of skills) byId[s.id] = statsForSkill(s, bySkill[s.id] ?? [], progress);

  const dependents = {};
  for (const s of skills) for (const p of s.prereq ?? []) (dependents[p] ??= []).push(s.id);
  for (const id of Object.keys(byId)) {
    byId[id].blocks = (dependents[id] ?? []).filter((d) => byId[d]?.qCount > 0 && !byId[d].certified);
  }

  const gaps = Object.values(byId).filter((x) => x.gap).map((x) => x.id);
  const blockers = gaps.filter((id) => byId[id].blocks.length > 0);
  return { byId, gaps, blockers };
}

/**
 * XP d'une réponse, selon la maîtrise de la question avant la réponse.
 * Question nouvelle : Ã—1,5 ; question déjÃ  maîtrisée : Ã—0,5. Une erreur rapporte XP_WRONG.
 */
export function xpForAnswer(q, ok, events = [], verified = true) {
  if (!ok) return XP_WRONG;
  const base = 10 + (q.difficulty ?? 1) * 5;
  const mastered = scoreOf(events) ?? 0;
  const factor = 1.5 - Math.min(1, mastered);
  // Une auto-évaluation Â« réussie Â» rapporte beaucoup moins : on ne gagne pas des XP en se notant bien.
  return Math.round(base * factor * (verified ? 1 : 0.4));
}

/** Applique le résultat d'une réponse : SRS, journal, historique, certification, XP, activité. */
export function recordAnswer(progress, bank, q, ok, quality, format, verified = true) {
  const p = structuredClone(progress);
  const now = Date.now();
  const log = p.qlog[q.id] ?? [];
  const xpGain = xpForAnswer(q, ok, log, verified);
  const prevFailed = log.length > 0 && log[log.length - 1].v === 0;

  p.cards[q.id] = nextCard(p.cards[q.id], quality, now);
  const event = { t: now, v: valueOfAnswer(ok, quality, verified), f: format ?? 'single_choice' };
  if (!verified) event.s = 1; // marque une auto-évaluation
  p.qlog[q.id] = [...log, event].slice(-MAX_LOG);

  // Journal par matière et par jour : alimente le tableau d'apprentissage (vue Streaks).
  p.journal = addJournal(p.journal ?? {}, now, q.subjectId, ok);

  // Régularité : un retour après une longue pause est récompensé, jamais le fait de s'absenter.
  const today = dayKey(now);
  p.activity = p.activity ?? {};
  if (!p.activity[today]) {
    const last = lastActiveBefore(p.activity, today);
    if (last && daysBetween(last, today) >= COMEBACK_DAYS) {
      p.stats.comebacks = (p.stats.comebacks ?? 0) + 1;
    }
  }
  p.activity = addActivity(p.activity, now);

  const day = today;
  const rec = { ...(p.skills[q.skill] ?? {}) };
  rec.seen = (rec.seen ?? 0) + 1;
  rec.days = addDay(rec.days, day);
  // Un jour Â« réussi Â» exige une réponse vérifiée : l'auto-évaluation ne compte pas pour la certification.
  if (ok && verified) rec.goodDays = addDay(rec.goodDays, day);
  p.skills[q.skill] = rec;

  const skillQuestions = bank.filter((x) => x.skill === q.skill);
  const s = statsForSkill({ id: q.skill }, skillQuestions, p);

  rec.history = [...(rec.history ?? []), { t: now, m: s.mastery }].slice(-MAX_HISTORY);
  const practiceOk = !s.hasPractice || s.practice >= CERT.practice;
  // Certification : toutes les questions à  100 %, sur au moins CERT.goodDays jours différents.
  if (!rec.certified && s.allMastered && (rec.goodDays?.length ?? 0) >= CERT.goodDays && practiceOk) {
    rec.certified = now;
  }

  p.xp += xpGain;
  p.stats.answered += 1;
  if (ok) p.stats.correct += 1;
  // Séries : bonnes réponses d'affilée, et rebonds après une erreur.
  p.stats.run = ok ? (p.stats.run ?? 0) + 1 : 0;
  p.stats.runBest = Math.max(p.stats.runBest ?? 0, p.stats.run);
  if (ok && prevFailed) p.stats.recoveries = (p.stats.recoveries ?? 0) + 1;
  return p;
}