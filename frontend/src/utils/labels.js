// Libellés affichés dans les pages, pour que l'on sache toujours où l'on se trouve.
export const KIND_LABEL = {
  domaine: 'Domaine',
  discipline: 'Discipline',
  sujet: 'Sujet',
  branche: 'Branche',
  chemin: 'Chemin',
  notion: 'Notion',
  competence: 'Compétence',
};

// Niveau suivant selon le niveau courant ('root' = accueil de l'exploration).
export const NEXT_KIND = {
  root: 'domaine',
  domaine: 'discipline',
  discipline: 'sujet',
  sujet: 'branche',
  branche: 'chemin',
  chemin: 'notion',
  notion: 'competence',
};

// Titre affiché au-dessus de la liste des enfants.
export const EXPLORE_HEADING = {
  domaine: 'Explorer les différents domaines',
  discipline: 'Explorer les différentes disciplines',
  sujet: 'Explorer les différents sujets',
  branche: 'Explorer les différentes branches',
  chemin: 'Explorer les différents chemins',
  notion: 'Explorer les notions principales',
  competence: 'Explorer les compétences',
};
