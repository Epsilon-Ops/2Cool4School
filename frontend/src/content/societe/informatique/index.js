import reseaux from './reseaux/index.js';
import programmation from './programmation/index.js';
import systemes from './systemes/index.js';
import cybersecurite from './cybersecurite/index.js';
import donnees from './donnees/index.js';

export default {
  kind: 'discipline',
  id: 'informatique',
  title: 'Informatique',
  desc: 'Étudier les systèmes informatiques, leur conception, leur fonctionnement et leurs usages.',
  icon: 'code',
  color: 'vert',
  children: [reseaux, programmation, systemes, cybersecurite, donnees],
};
