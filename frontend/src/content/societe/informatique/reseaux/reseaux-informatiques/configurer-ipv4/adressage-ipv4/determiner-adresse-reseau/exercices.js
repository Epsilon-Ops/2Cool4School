// Blocs d'exercices de la compétence. Voir content/README.md pour le format.
export default [
  {
    id: 'identifier-reseau',
    title: 'Identifier le réseau',
    questions: [{ type: 'ipv4-network' }],
  },
  {
    id: 'serie-trois-questions',
    title: 'Série : trois questions',
    questions: [
      { type: 'ipv4-network' },
      { type: 'ipv4-network' },
      {
        type: 'qcm',
        statement: [{ type: 'p', text: 'Quel masque correspond au préfixe /24 ?' }],
        choices: ['255.255.0.0', '255.255.255.0', '255.255.255.128', '255.0.0.0'],
        answer: 1,
        explanation: '/24 signifie 24 bits à 1 : 255.255.255.0.',
      },
    ],
  },
];
