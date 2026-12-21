import { buildChildren } from '../tree.js';

const found = import.meta.glob('./*/index.js', { eager: true });

export default {
  kind: 'domaine',
  id: 'sciences_info_math',
  title: 'Science Info-Mathématiques',
  desc: 'Exploration des fondements théoriques et appliqués du numérique et des sciences exactes : algorithmique, logique, structures de données, algèbre, analyse et modélisation.',
  icon: 'sigma',
  color: 'nebuleuse',
  children: buildChildren(found, {
    informatique: {
      kind: 'discipline',
      id: 'informatique',
      title: 'Informatique',
      desc: 'Étudier les systèmes informatiques, leur conception, leur fonctionnement et leurs usages.',
      icon: 'code',
      color: 'vert',
    },
    mathematiques: {
      kind: 'discipline',
      id: 'mathematiques',
      title: 'Mathématiques',
      desc: 'Algèbre, analyse, logique et modélisation.',
      icon: 'sigma',
      color: 'cobalt',
    },
  }),
};
