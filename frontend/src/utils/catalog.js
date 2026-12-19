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

export const hrefFor = (nodes) => '#/explorer/' + nodes.map((n) => n.id).join('/');
