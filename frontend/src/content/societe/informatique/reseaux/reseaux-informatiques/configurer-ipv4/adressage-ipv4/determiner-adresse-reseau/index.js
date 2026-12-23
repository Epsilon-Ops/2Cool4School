import exercices from './exercices.js';

export default {
  kind: 'competence',
  competence: true,
  id: 'determiner-adresse-reseau',
  title: 'Déterminer une adresse réseau',
  desc: 'À partir d’une adresse IPv4 et d’un masque, déterminer le réseau auquel appartient une machine.',
  icon: 'target',
  color: 'bleu',
  mastery: {
    comprehension: 100,
    retention: 76,
    application: 52,
    transfert: 31,
    autonomie: 15,
    expertise: 1,
  },
  content: [
    { type: 'h', text: 'Cours' },
    {
      type: 'p',
      text: 'Une adresse IPv4 contient 32 bits, écrits en quatre octets séparés par des points. Le masque indique quels bits désignent le réseau.',
    },
    { type: 'latex', display: true, tex: '\\text{Réseau} = \\text{Adresse} \\land \\text{Masque}' },
    {
      type: 'list',
      items: ['Identifier l’adresse et le masque.', 'Appliquer le ET logique bit à bit.', 'Justifier le résultat.'],
    },
  ],
  exercises: exercices,
  children: [],
};
