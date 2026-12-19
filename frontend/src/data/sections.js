// Sections principales de l'application (barre de navigation + pages).
// Pour ajouter du contenu à une section, ajoute `content: [...]` (voir data/catalog.js pour la syntaxe).
export const SECTIONS = [
  { id: 'parcours', title: 'Mon parcours', short: 'Parcours', icon: 'route', color: 'bleu', desc: 'Objectifs et activités à suivre.' },
  { id: 'competences', title: 'Compétences', short: 'Compétences', icon: 'star', color: 'jaune', desc: 'Maîtrise et prérequis.' },
  { id: 'missions', title: 'Missions', icon: 'flag', color: 'rouge', desc: 'Projets et situations concrètes.' },
  { id: 'ressources', title: 'Ressources', icon: 'book', color: 'violet', desc: 'Cours, livres et références.' },
  { id: 'progression', title: 'Progression', icon: 'chart', color: 'turquoise', desc: 'Historique et portfolio.' },
  { id: 'profil', title: 'Profil', icon: 'user', color: 'rose', desc: 'Ton compte et tes préférences.' },
];

export const NAV = [
  { id: 'accueil', title: 'Accueil', short: 'Accueil', icon: 'home', color: 'vert', href: '#/' },
  { id: 'explorer', title: 'Explorer', icon: 'compass', color: 'vert', href: '#/explorer' },
  ...SECTIONS.map((s) => ({ ...s, href: `#/${s.id}` })),
];
