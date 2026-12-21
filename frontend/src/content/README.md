# Organisation du contenu

Chaque dossier correspond à un niveau de la hiérarchie. Chaque `index.js` exporte un objet
et importe ses enfants.

    domaine      content/technologie/
    discipline   content/technologie/info_scolaire/
    sujet        content/technologie/info_scolaire/reseaux_sco/
    branche      .../reseaux_sco/01_reseaux_sco/
    chemin       .../01_reseaux_sco/A01_reseaux_sco/
    notion       ...
    compétence   ...

## Réserver des éléments avant de créer leurs dossiers

Dans `children`, tu peux écrire directement les données des enfants, sous forme d'objet dont
la clé est le nom du dossier prévu. Ces éléments s'affichent comme les autres, avec une
pastille « Prévu » en développement.

    children: {
      '01_reseaux_sco': { kind: 'branche', id: '01_reseaux_sco', title: '…', icon: 'network', color: 'bleu', children: {} },
    }

Quand le dossier existe, remplace l'entrée par un import dans un tableau :

    import reseaux01 from './01_reseaux_sco/index.js';
    children: [reseaux01],

Remarques :
- Une entrée avec `kind: 'competence'` est une compétence, même sans `competence: true`.
- Les `id` peuvent se répéter dans des branches différentes : le chemin complet fait foi.
- Un avertissement apparaît dans la console si deux enfants d'un même parent ont le même `id`.

## Champs d'un nœud

    kind        'domaine' | 'discipline' | 'sujet' | 'branche' | 'chemin' | 'notion' | 'competence'
    id          identifiant (unique parmi ses frères)
    title, desc, icon (voir src/icons), color (voir src/theme/palette.js)
    children    tableau de nœuds importés, ou objet { 'nom_du_dossier_prevu': {...} }
    content     blocs de cours (optionnel) : { type: 'h' | 'p' | 'list' | 'latex', ... }
    mastery     (compétence) { comprehension, retention, application, transfert, autonomie, expertise } de 0 à 100
    exercises   (compétence) tableau de blocs d'exercices (voir exercices.js)

## Format d'un bloc d'exercices

    { id, title, questions: [ question, ... ] }

Une question est un objet `{ type, ... }` :
- `{ type: 'ipv4-network' }` : adresse et masque générés au hasard à chaque affichage.
- `{ type: 'qcm', statement: [blocs], choices: [...], answer: indexDeLaBonneReponse, explanation }`
  Les choix sont mélangés automatiquement à chaque affichage.

Un bloc à une question propose « Autre énoncé » ; un bloc à plusieurs questions propose « Question suivante ».

## Index qui se mettent à jour toutes seules

Chaque index déclare ses enfants prévus, et importe automatiquement les dossiers réels :

    const found = import.meta.glob('./*/index.js', { eager: true });
    children: buildChildren(found, {
      nom_du_dossier: { kind: 'sujet', id: '...', title: '...', desc: '...', icon: '...', color: '...' },
    }),

- Dossier prévu sans index.js : affiché avec les valeurs prévues.
- Dossier créé avec son index.js : ses valeurs remplacent les prévues, à tous les niveaux.
- Dossier créé sans prévision : ajouté automatiquement.

Si une création de dossier n'apparaît pas tout de suite, relance `npm run dev`.
