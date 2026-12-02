/**
 * Progression d'un cours : moyenne des maîtrises de ses questions indexées.
 *
 * Un cours est maîtrisé à fond quand toutes ses questions sont à 100 %.
 * Les notions consultées ne font pas progresser le pourcentage : seule la pratique le fait.
 */
import { questionFraction } from './mastery.js';

export const ACQUIRED = 1;     // une question est acquise uniquement à 100 %
export const noteKey = (sectionId, term) => `${sectionId}::${term}`;

/** Notion consultée (« lue »). Affichée, mais sans effet sur le pourcentage. */
export function notionRead(courseId, sectionId, term, progress) {
  return Boolean(progress.course?.[courseId]?.[noteKey(sectionId, term)]);
}

/** Une question est-elle maîtrisée à 100 % ? */
export function isAcquired(qid, progress) {
  return questionFraction(progress.qlog, qid) >= ACQUIRED;
}

/** Questions jouables (hors brouillons) d'une liste d'identifiants, sans doublon. */
function playableIds(ids, playable) {
  const unique = [...new Set(ids ?? [])];
  return playable ? unique.filter((id) => playable.has(id)) : unique;
}

/** { done, total } : questions maîtrisées à 100 % sur le total. */
export function countAcquired(ids, progress, playable) {
  const list = playableIds(ids, playable);
  return { done: list.filter((id) => isAcquired(id, progress)).length, total: list.length };
}

/** Pourcentage moyen de maîtrise des questions (entier, 100 seulement si toutes sont à 100 %). */
export function masteryOf(ids, progress, playable) {
  const list = playableIds(ids, playable);
  if (!list.length) return 0;
  const sum = list.reduce((a, id) => a + questionFraction(progress.qlog, id), 0);
  return Math.floor((100 * sum) / list.length);
}

export const sectionPct = (courseId, section, progress, playable) =>
  masteryOf(section.questionIds, progress, playable);

export function coursePct(course, progress, playable) {
  return masteryOf(course.sections.flatMap((s) => s.questionIds ?? []), progress, playable);
}

/** Pourcentage d'un ensemble de cours (chapitre, matière). */
export function groupPct(courses, progress, playable) {
  return masteryOf(courses.flatMap((c) => c.sections.flatMap((s) => s.questionIds ?? [])), progress, playable);
<<<<<<< HEAD
=======
}

/** Cours maîtrisé à fond : au moins une question, et toutes à 100 %. */
export function courseMastered(course, progress, playable) {
  const list = playableIds(course.sections.flatMap((s) => s.questionIds ?? []), playable);
  return list.length > 0 && list.every((id) => isAcquired(id, progress));
>>>>>>> 48e7859 (OO)
}

/** Cours maîtrisé à fond : au moins une question, et toutes à 100 %. */
export function courseMastered(course, progress, playable) {
  const list = playableIds(course.sections.flatMap((s) => s.questionIds ?? []), playable);
  return list.length > 0 && list.every((id) => isAcquired(id, progress));
}