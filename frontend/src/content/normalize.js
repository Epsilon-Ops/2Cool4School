// Transforme l'arbre déclaré dans les index en arbre utilisable par l'application.
//
// `children` accepte deux formes :
//  - un tableau de nœuds importés (dossiers créés) : [bda, lifapc]
//  - un objet dont les clés sont les noms de dossiers PRÉVUS, pour réserver des nœuds
//    qui n'existent pas encore : { '01_reseaux_sco': { kind, id, title, ... } }
//
// Les nœuds prévus s'affichent exactement comme les autres. Ils sont marqués `planned: true`
// (affiché en « prévu » uniquement en développement). Quand le dossier est créé, il suffit de
// remplacer l'entrée de l'objet par un import dans un tableau.

const DEV = import.meta.env.DEV;

function entriesOf(children) {
  if (!children) return [];
  if (Array.isArray(children)) {
    return children.filter(Boolean).map((node) => ({ node, planned: node.planned === true }));
  }
  return Object.entries(children).map(([folder, value]) => ({
    node: { ...value, id: value.id ?? folder, folder },
    planned: true,
  }));
}

export function normalizeNode(raw, planned = false) {
  const { children, ...rest } = raw;
  const entries = entriesOf(children);

  if (DEV) {
    const seen = new Set();
    for (const { node } of entries) {
      if (seen.has(node.id)) {
        console.warn(`[contenu] identifiant en double « ${node.id} » dans « ${rest.id} »`);
      }
      seen.add(node.id);
    }
  }

  const isPlanned = planned || rest.planned === true;
  return {
    ...rest,
    // Une entrée « kind: competence » est une compétence, même sans le champ `competence: true`.
    competence: rest.competence ?? rest.kind === 'competence',
    mastery: rest.mastery ?? {},
    planned: isPlanned,
    children: entries.map(({ node, planned: childPlanned }) => normalizeNode(node, childPlanned)),
  };
}
