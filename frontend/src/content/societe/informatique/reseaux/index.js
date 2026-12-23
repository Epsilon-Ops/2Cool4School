import reseauxInformatiques from './reseaux-informatiques/index.js';

export default {
  kind: 'sujet',
  id: 'reseaux',
  title: 'Réseaux',
  desc: 'Protocoles, adressages, routages, sécurité.',
  icon: 'network',
  color: 'bleu',
  children: [reseauxInformatiques],
};
