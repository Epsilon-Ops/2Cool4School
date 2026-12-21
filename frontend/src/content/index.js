// Point d'entrée du contenu : les domaines sont découverts automatiquement.
// L'ordre ci-dessous est celui d'affichage ; un nouveau dossier de domaine est ajouté à la fin.
import { buildChildren } from './tree.js';
import { normalizeNode } from './normalize.js';

const found = import.meta.glob('./*/index.js', { eager: true });

export const domains = buildChildren(
  found,
  {
    sciences_info_math: {},
    technologie: {},
    langues: {},
    'vie-pratique': {},
  },
  { exclude: ['sciences'] }
).map((d) => normalizeNode(d));
