// Point d'entrée du contenu : l'ordre des domaines ici détermine l'ordre d'affichage.
import sciences from './sciences/index.js';
import technologie from './technologie/index.js';
import langues from './langues/index.js';
import viePratique from './vie-pratique/index.js';
import { normalizeNode } from './normalize.js';

export const domains = [sciences, technologie, langues, viePratique].map((d) => normalizeNode(d));
