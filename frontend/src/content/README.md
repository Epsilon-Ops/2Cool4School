# Organisation du contenu

Chaque dossier correspond à un niveau de la hiérarchie. Chaque `index.js` exporte un objet
et importe ses enfants. Pour ajouter un élément, crée son dossier, écris son `index.js`
puis importe-le dans le `index.js` du parent.

    domaine      content/technologie/
    discipline   content/technologie/informatique/
    sujet        content/technologie/informatique/reseaux/
    branche      content/technologie/informatique/reseaux/reseaux-informatiques/
    chemin       .../reseaux-informatiques/configurer-ipv4/
    notion       .../configurer-ipv4/adressage-ipv4/
    compétence   .../adressage-ipv4/determiner-adresse-reseau/

Une compétence a un fichier `exercices.js` séparé, pour ajouter des exercices sans toucher à la page.

## Champs d'un nœud

    kind        'domaine' | 'discipline' | 'sujet' | 'branche' | 'chemin' | 'notion' | 'competence'
    id          unique parmi ses frères (les compétences doivent être uniques dans tout le catalogue)
    title, desc, icon (voir src/icons), color (voir src/theme/palette.js)
    children    tableau des enfants (vide = placeholder affiché)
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
