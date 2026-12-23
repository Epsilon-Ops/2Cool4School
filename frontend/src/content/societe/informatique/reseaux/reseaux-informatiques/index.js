import basesReseaux from './bases-reseaux/index.js';
import configurerIpv4 from './configurer-ipv4/index.js';
import analyserTrames from './analyser-trames/index.js';

export default {
  kind: 'branche',
  id: 'reseaux-informatiques',
  title: 'Réseaux informatiques',
  desc: 'Comprendre les réseaux, de la théorie à la configuration.',
  icon: 'network',
  color: 'bleu',
  children: [basesReseaux, configurerIpv4, analyserTrames],
};
