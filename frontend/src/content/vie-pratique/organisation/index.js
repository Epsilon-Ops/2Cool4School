// Discipline « Informatique ».
//
// Ce fichier liste les sujets prévus. Chaque sujet s'affiche tout de suite avec les valeurs
// écrites ici. Dès que tu crées son dossier avec son index.js, ses valeurs réelles remplacent
// celles d'ici, et tu peux aussi prévoir ses branches, chemins et compétences dans ce même format.
import { buildChildren } from '../../tree.js';

const found = import.meta.glob('./*/index.js', { eager: true });

export default {
  kind: 'discipline',
  id: 'organisation',
  title: 'Organisation',
  desc: 'Structurer les méthodes de travail, gérer les projets et optimiser l’efficacité collective.',
  icon: 'layer',
  color: 'ectoplasme',

  children: buildChildren(found, {
    info_fondamentaux: {
      kind: 'sujet',
      id: 'info_fondamentaux',
      title: 'Fondamentaux',
      desc: 'Comprendre les concepts essentiels de l’informatique, notamment les algorithmes, les structures de données et la logique de programmation.',
      icon: 'code',
      color: 'vert',
      children: {
        algo_struct: {
          kind: 'branche',
          id: 'algo_struct',
          title: 'Algorithmique et structures de données',
          desc: 'Conception de méthodes de résolution logique et organisation optimale des informations en mémoire (arbres, graphes, listes, tris) pour maximiser les performances.',
          icon: 'tree',
          color: 'vert',
        },
      }
    }
})
}