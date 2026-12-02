/**
 * MaÃ®trise, confiance, certification et lacunes.
 *
<<<<<<< HEAD
 * RÃ¨gles (v3) :
 * - Chaque question a une maÃ®trise de 0 Ã  100 %, calculÃ©e par relecture de son journal (progress.qlog).
 * - Une bonne rÃ©ponse vÃ©rifiÃ©e ajoute un crÃ©dit ; une erreur fait perdre 40 % de la maÃ®trise acquise.
 * - Au plus DAY_CAP bonnes rÃ©ponses par jour comptent pour une mÃªme question : la maÃ®trise demande
 *   des rÃ©visions rÃ©parties sur plusieurs jours, pas une sÃ©rie d'essais le mÃªme jour.
 * - L'auto-Ã©valuation peut faire progresser, mais plafonnÃ©e Ã  SELF_CAP : elle ne valide jamais seule.
 * - Une question n'est maÃ®trisÃ©e qu'Ã  100 %.
 * - Une compÃ©tence est maÃ®trisÃ©e (et certifiable) seulement si toutes ses questions sont Ã  100 %.
 * - Un cours est maÃ®trisÃ© Ã  fond si toutes ses questions indexÃ©es sont Ã  100 % (voir courseProgress.js).
=======
 * Règles (v3) :
 * - Chaque question a une maîtrise de 0 à 100 %, calculée par relecture de son journal (progress.qlog).
 * - Une bonne réponse vérifiée ajoute un crédit ; une erreur fait perdre 40 % de la maîtrise acquise.
 * - Au plus DAY_CAP bonne réponse par jour compte pour une même question : la maîtrise demande
 *   des révisions réparties sur plusieurs jours (8 jours minimum pour 100 %), pas une série d'essais.
 * - L'auto-évaluation peut faire progresser, mais plafonnée à SELF_CAP : elle ne valide jamais seule.
 * - Une question n'est maîtrisée qu'à 100 %.
 * - Une compétence est maîtrisée (et certifiable) seulement si toutes ses questions sont à 100 %.
 * - Un cours est maîtrisé à fond si toutes ses questions indexées sont à 100 % (voir courseProgress.js).
>>>>>>> 48e7859 (OO)
 */
import { nextCard } from './srs.js';
import { PRACTICE_FORMATS } from './formats.js';
import { addActivity, addJournal, dayKey, daysBetween, lastActiveBefore } from './activity.js';

export const LEVELS = [
  { min: 0, name: 'DÃ©butant' },
  { min: 5, name: 'Apprenti' },
  { min: 10, name: 'InitiÃ©' },
  { min: 15, name: 'Amateur' },
  { min: 20, name: 'Novice' },
  { min: 25, name: 'Novice confirmÃ©' },
  { min: 30, name: 'Ã‰lÃ¨ve prometteur' },
  { min: 35, name: 'Pratiquant' },
  { min: 40, name: 'IntermÃ©diaire' },
  { min: 45, name: 'IntermÃ©diaire confirmÃ©' },
  { min: 50, name: 'CompÃ©tent' },
  { min: 55, name: 'Talentueux' },
  { min: 60, name: 'AvancÃ©' },
  { min: 65, name: 'AvancÃ© confirmÃ©' },
  { min: 70, name: 'VÃ©tÃ©ran' },
  { min: 75, name: 'Professionnel' },
  { min: 80, name: 'Expert' },
  { min: 85, name: 'Expert confirmÃ©' },
  { min: 90, name: 'Ã‰lite' },
  { min: 95, name: 'MaÃ®tre' },
  { min: 100, name: 'Grand MaÃ®tre' },
  { min: 110, name: 'MaÃ®tre SuprÃªme' },
  { min: 120, name: 'Champion' },
  { min: 130, name: 'Champion Ã‰lite' },
  { min: 140, name: 'Virtuose' },
  { min: 150, name: 'Prodige' },
  { min: 175, name: 'GÃ©nie' },
  { min: 200, name: 'LÃ©gende' },
  { min: 225, name: 'LÃ©gende Vivante' },
  { min: 250, name: 'Mythique' },
  { min: 275, name: 'Mythique SuprÃªme' },
  { min: 300, name: 'Immortel' },
  { min: 350, name: 'Titan' },
  { min: 400, name: 'Titan SuprÃªme' },
  { min: 450, name: 'DivinitÃ©' },
  { min: 500, name: 'Demi-Dieu' },
  { min: 600, name: 'Dieu' },
  { min: 700, name: 'Dieu SuprÃªme' },
  { min: 800, name: 'CÃ©leste' },
  { min: 900, name: 'Transcendant' },
  { min: 1000, name: 'Ultime' },
  { min: 1250, name: 'Ã‰ternel' },
  { min: 1500, name: 'Omnipotent' },
  { min: 2000, name: 'ÃŠtre Absolu' },
  { min: 2500, name: 'Au-delÃ  des Limites' },
  { min: 3000, name: 'LÃ©gende Cosmique' }, // exige aussi la certification
];

export { PRACTICE_FORMATS };
export const kindOf = (format) => (PRACTICE_FORMATS.includes(format) ? 'practice' : 'theory');

<<<<<<< HEAD
// ConservÃ©s pour compatibilitÃ© avec les anciens imports (non utilisÃ©s par le calcul v3).
export const REFERENCE_COUNT = 8;
export const EVIDENCE_FULL = 2;

export const GAP_BELOW = 50;      // lacune : maÃ®trise sous ce seuil...
export const GAP_MIN_EVENTS = 3;  // ...aprÃ¨s au moins 3 rÃ©ponses
export const UNLOCK = 50;         // seuil de dÃ©blocage des compÃ©tences suivantes
// Certification : toutes les questions de la compÃ©tence Ã  100 %, rÃ©parties sur plusieurs jours.
=======
// Conservés pour compatibilité avec les anciens imports (non utilisés par le calcul v3).
export const REFERENCE_COUNT = 8;
export const EVIDENCE_FULL = 2;

export const GAP_BELOW = 50;      // lacune : maîtrise sous ce seuil...
export const GAP_MIN_EVENTS = 3;  // ...après au moins 3 réponses
export const UNLOCK = 50;         // seuil de déblocage des compétences suivantes
// Certification : toutes les questions de la compétence à 100 %, réparties sur plusieurs jours.
>>>>>>> 48e7859 (OO)
export const CERT = { mastery: 100, goodDays: 3, practice: 60 };
export const MAX_LOG = 20;
export const MAX_HISTORY = 40;
export const MAX_DAYS = 60;
export const XP_WRONG = 2;        // une erreur rapporte un peu d'XP : l'effort compte
export const COMEBACK_DAYS = 7;   // retour aprÃ¨s au moins 7 jours sans activitÃ©

/** CrÃ©dits de maÃ®trise par bonne rÃ©ponse. */
export const CREDIT = { strong: 0.25, ok: 0.15, selfStrong: 0.08, selfOk: 0.04 };
export const DAY_CAP = 2;         // bonnes rÃ©ponses comptÃ©es au plus par jour et par question
export const SELF_CAP = 0.5;      // plafond de la part auto-Ã©valuÃ©e
export const WRONG_KEEP = 0.6;    // une erreur conserve 60 % de la maÃ®trise

/** Crédits de maîtrise par bonne réponse. */
export const CREDIT = { strong: 0.125, ok: 0.075, selfStrong: 0.04, selfOk: 0.02 };
// 8 bonnes réponses « très bien » sont nécessaires pour 100 % : une seule compte par jour,
// donc au moins 8 jours distincts pour maîtriser une question à fond.
export const DAY_CAP = 1;         // bonnes réponses comptées au plus par jour et par question
export const SELF_CAP = 0.5;      // plafond de la part auto-évaluée
export const WRONG_KEEP = 0.6;    // une erreur conserve 60 % de la maîtrise

const DAY = 86400000;
const addDay = (arr = [], day) => (arr.includes(day) ? arr : [...arr, day].slice(-MAX_DAYS));

/**
<<<<<<< HEAD
 * Valeur d'une rÃ©ponse, entre 0 et 1.
 * Une auto-Ã©valuation est plafonnÃ©e : Â« Compris Â» vaut 0,6 et Â« Presque Â» 0,3.
=======
 * Valeur d'une réponse, entre 0 et 1.
 * Une auto-évaluation est plafonnée : « Compris » vaut 0,6 et « Presque » 0,3.
>>>>>>> 48e7859 (OO)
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
<<<<<<< HEAD
 * MaÃ®trise d'une question (0 Ã  1) Ã  partir de son journal, relu dans l'ordre chronologique.
 * Retourne null si la question n'a jamais Ã©tÃ© travaillÃ©e.
=======
 * Maîtrise d'une question (0 à 1) à partir de son journal, relu dans l'ordre chronologique.
 * Retourne null si la question n'a jamais été travaillée.
>>>>>>> 48e7859 (OO)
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

<<<<<<< HEAD
/** MaÃ®trise d'une question, de 0 Ã  1 (0 si jamais travaillÃ©e). */
=======
/** Maîtrise d'une question, de 0 à 1 (0 si jamais travaillée). */
>>>>>>> 48e7859 (OO)
export function questionFraction(qlog = {}, qid) {
  return scoreOf(qlog[qid] ?? []) ?? 0;
}

<<<<<<< HEAD
/** MaÃ®trise d'une question en pourcentage entier (100 seulement si elle est vraiment Ã  100 %). */
=======
/** Maîtrise d'une question en pourcentage entier (100 seulement si elle est vraiment à 100 %). */
>>>>>>> 48e7859 (OO)
export function questionPct(progress, qid) {
  return Math.floor(100 * questionFraction(progress.qlog, qid));
}

<<<<<<< HEAD
/** Vrai si la question est maÃ®trisÃ©e Ã  100 %. */
=======
/** Vrai si la question est maîtrisée à 100 %. */
>>>>>>> 48e7859 (OO)
export function isQuestionMastered(progress, qid) {
  return questionFraction(progress.qlog, qid) >= 1;
}

<<<<<<< HEAD
/** Moyenne des maÃ®trises d'une liste de questions (0 Ã  1), Ã©ventuellement filtrÃ©e par nature. */
=======
/** Moyenne des maîtrises d'une liste de questions (0 à 1), éventuellement filtrée par nature. */
>>>>>>> 48e7859 (OO)
function meanFraction(questionIds, qlog, kind) {
  if (!questionIds.length) return 0;
  let sum = 0;
  for (const id of questionIds) {
    const events = (qlog[id] ?? []).filter((e) => !kind || kindOf(e.f) === kind);
    sum += scoreOf(events) ?? 0;
  }
  return sum / questionIds.length;
}

/** Niveau de maÃ®trise. Â« MaÃ®tre Â» exige la certification. */
export function levelOf(mastery, certified = false) {
  let lvl = LEVELS[0];
  for (const l of LEVELS) if (mastery >= l.min) lvl = l;
  if (lvl.name === 'MaÃ®tre' && !certified) return LEVELS[4];
  return lvl;
}

export function confidenceLabel(c) {
  if (c < 40) return 'Faible';
  if (c < 75) return 'Moyenne';
  return 'Ã‰levÃ©e';
}

/** Une question dont la derniÃ¨re rÃ©ponse Ã©tait fausse (pour le mode Â« reprise Â»). */
export function lastWasFailed(qlog = {}, id) {
  const events = qlog[id];
  return Boolean(events?.length) && events[events.length - 1].v === 0;
}

/** Statistiques d'une compÃ©tence Ã  partir de ses questions et de la progression. */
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

  // FraÃ®cheur : temps Ã©coulÃ© depuis la derniÃ¨re rÃ©ponse sur la compÃ©tence.
  const times = qids.flatMap((id) => (qlog[id] ?? []).map((e) => e.t));
  const lastAt = times.length ? Math.max(...times) : null;
  const staleDays = lastAt ? Math.floor((Date.now() - lastAt) / DAY) : null;
  const risk = staleDays === null ? null : staleDays >= 14 ? 'Ã‰levÃ©' : staleDays >= 7 ? 'Moyen' : 'Faible';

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
 * Statistiques de toutes les compÃ©tences, plus les lacunes et les compÃ©tences bloquantes
 * (une lacune dont dÃ©pend une compÃ©tence pas encore certifiÃ©e).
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
<<<<<<< HEAD
 * XP d'une rÃ©ponse, selon la maÃ®trise de la question avant la rÃ©ponse.
 * Question nouvelle : Ã—1,5 ; question dÃ©jÃ  maÃ®trisÃ©e : Ã—0,5. Une erreur rapporte XP_WRONG.
=======
 * XP d'une réponse, selon la maîtrise de la question avant la réponse.
 * Question nouvelle : ×1,5 ; question déjà maîtrisée : ×0,5. Une erreur rapporte XP_WRONG.
>>>>>>> 48e7859 (OO)
 */
export function xpForAnswer(q, ok, events = [], verified = true) {
  if (!ok) return XP_WRONG;
  const base = 10 + (q.difficulty ?? 1) * 5;
  const mastered = scoreOf(events) ?? 0;
  const factor = 1.5 - Math.min(1, mastered);
  // Une auto-Ã©valuation Â« rÃ©ussie Â» rapporte beaucoup moins : on ne gagne pas des XP en se notant bien.
  return Math.round(base * factor * (verified ? 1 : 0.4));
}

/** Applique le rÃ©sultat d'une rÃ©ponse : SRS, journal, historique, certification, XP, activitÃ©. */
export function recordAnswer(progress, bank, q, ok, quality, format, verified = true) {
  const p = structuredClone(progress);
  const now = Date.now();
  const log = p.qlog[q.id] ?? [];
  const xpGain = xpForAnswer(q, ok, log, verified);
  const prevFailed = log.length > 0 && log[log.length - 1].v === 0;

  p.cards[q.id] = nextCard(p.cards[q.id], quality, now);
  const event = { t: now, v: valueOfAnswer(ok, quality, verified), f: format ?? 'single_choice' };
  if (!verified) event.s = 1; // marque une auto-Ã©valuation
  p.qlog[q.id] = [...log, event].slice(-MAX_LOG);

  // Journal par matiÃ¨re et par jour : alimente le tableau d'apprentissage (vue Streaks).
  p.journal = addJournal(p.journal ?? {}, now, q.subjectId, ok);

  // RÃ©gularitÃ© : un retour aprÃ¨s une longue pause est rÃ©compensÃ©, jamais le fait de s'absenter.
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
  // Un jour Â« rÃ©ussi Â» exige une rÃ©ponse vÃ©rifiÃ©e : l'auto-Ã©valuation ne compte pas pour la certification.
  if (ok && verified) rec.goodDays = addDay(rec.goodDays, day);
  p.skills[q.skill] = rec;

  const skillQuestions = bank.filter((x) => x.skill === q.skill);
  const s = statsForSkill({ id: q.skill }, skillQuestions, p);

  rec.history = [...(rec.history ?? []), { t: now, m: s.mastery }].slice(-MAX_HISTORY);
  const practiceOk = !s.hasPractice || s.practice >= CERT.practice;
<<<<<<< HEAD
  // Certification : toutes les questions Ã  100 %, sur au moins CERT.goodDays jours diffÃ©rents.
=======
  // Certification : toutes les questions à 100 %, sur au moins CERT.goodDays jours différents.
>>>>>>> 48e7859 (OO)
  if (!rec.certified && s.allMastered && (rec.goodDays?.length ?? 0) >= CERT.goodDays && practiceOk) {
    rec.certified = now;
  }

  p.xp += xpGain;
  p.stats.answered += 1;
  if (ok) p.stats.correct += 1;
  // SÃ©ries : bonnes rÃ©ponses d'affilÃ©e, et rebonds aprÃ¨s une erreur.
  p.stats.run = ok ? (p.stats.run ?? 0) + 1 : 0;
  p.stats.runBest = Math.max(p.stats.runBest ?? 0, p.stats.run);
  if (ok && prevFailed) p.stats.recoveries = (p.stats.recoveries ?? 0) + 1;
  return p;
}