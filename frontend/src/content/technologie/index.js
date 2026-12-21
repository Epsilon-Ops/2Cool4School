import informatique from './informatique/index.js';
import electronique from './electronique/index.js';
import automatisation from './automatisation/index.js';
import info_scolaire from './info_scolaire/index.js';

export default {
  kind: 'domaine',
  id: 'technologie',
  title: 'Technologie',
  desc: 'Comprendre, concevoir et maîtriser les systèmes techniques et numériques.',
  icon: 'cpu',
  color: 'vert',
  children: [informatique, electronique, automatisation, info_scolaire],
};
