export const MASTERY_KEYS = ['comprehension', 'retention', 'application', 'transfert', 'autonomie', 'expertise'];

// Compétence : moyenne des six niveaux de maîtrise.
// Autre nœud : moyenne de ses enfants. Sans données, la valeur est 0.
export function progressOf(node) {
  if (node.competence) {
    return MASTERY_KEYS.reduce((sum, k) => sum + (node.mastery?.[k] ?? 0), 0) / MASTERY_KEYS.length;
  }
  const kids = node.children ?? [];
  if (!kids.length) return 0;
  return kids.reduce((sum, k) => sum + progressOf(k), 0) / kids.length;
}

export const formatPct = (value) => `${Number(value).toFixed(2)}%`;
