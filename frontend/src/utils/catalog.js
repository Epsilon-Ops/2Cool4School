import { domains } from '../content/index.js';

// Renvoie le chemin complet (liste de nœuds) menant au premier nœud qui vérifie `predicate`.
export function findPath(predicate, nodes = domains, trail = []) {
  for (const node of nodes) {
    const next = [...trail, node];
    if (predicate(node)) return next;
    if (node.children?.length) {
      const found = findPath(predicate, node.children, next);
      if (found) return found;
    }
  }
  return null;
}

// Parcourt l'arbre à partir des identifiants de l'URL, un niveau à la fois.
// Le chemin est unique même si deux nœuds ont le même id dans des branches différentes.
// Au premier nœud « competence », les segments restants désignent un bloc d'exercices.
// Renvoie { trail, rest } ou null si un segment ne correspond à rien.
export function walkPath(segments = []) {
  const trail = [];
  let list = domains;
  let i = 0;
  for (; i < segments.length; i++) {
    const node = list.find((n) => n.id === segments[i]);
    if (!node) return null;
    trail.push(node);
    if (node.competence) {
      i++;
      break;
    }
    list = node.children ?? [];
  }
  return { trail, rest: segments.slice(i) };
}

export const hrefFor = (nodes) => '#/explorer/' + nodes.map((n) => n.id).join('/');
export const competenceHref = (nodes) => '#/competence/' + nodes.map((n) => n.id).join('/');
export const exerciseHref = (nodes, blockId) =>
  '#/apprendre/' + [...nodes.map((n) => n.id), blockId].join('/');
