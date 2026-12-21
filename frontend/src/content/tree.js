// Construit la liste des enfants d'un index, en fusionnant :
//   - les dossiers RÉELS (avec leur index.js), trouvés automatiquement par import.meta.glob ;
//   - les entrées PRÉVUES écrites dans l'index parent (clé = nom du futur dossier).
//
// Usage dans un index (une seule fois, en haut du fichier) :
//   const found = import.meta.glob('./*/index.js', { eager: true });
//   children: buildChildren(found, { nom_du_dossier: { kind, id, title, ... } })
//
// Règles :
//   - dossier prévu sans index.js  → affiché avec ses valeurs prévues (planned: true)
//   - dossier créé avec son index.js → ses valeurs remplacent les prévues, champ par champ
//     (et ses propres enfants prévus sont fusionnés récursivement, à tous les niveaux)
//   - dossier créé sans prévision  → ajouté automatiquement à la fin, par ordre alphabétique
//
// Options : { exclude: ['nom_dossier'] } pour masquer un dossier réel.
// Un index exportant `hidden: true` est aussi masqué.

const folderOf = (path) => path.split('/')[1];

// Transforme `children` (tableau ou objet prévu) en liste de nœuds.
function toList(children) {
  if (!children) return [];
  if (Array.isArray(children)) return children.filter(Boolean);
  return Object.entries(children).map(([folder, value]) => ({
    title: folder,
    ...value,
    folder,
    id: value.id ?? folder,
    planned: true,
  }));
}

// Fusionne une entrée prévue (planned) avec le dossier réel (real), récursivement.
function mergeNode(planned, real) {
  const realByFolder = new Map(toList(real.children).map((k) => [k.folder ?? k.id, k]));
  const kids = [];

  for (const pk of toList(planned.children)) {
    const key = pk.folder ?? pk.id;
    const rk = realByFolder.get(key);
    if (rk) {
      kids.push(mergeNode(pk, rk));
      realByFolder.delete(key);
    } else {
      kids.push(pk);
    }
  }
  kids.push(...realByFolder.values());

  return {
    ...planned,
    ...real,
    folder: real.folder ?? planned.folder,
    id: real.id ?? planned.id,
    planned: false,
    children: kids,
  };
}

export function buildChildren(found = {}, planned = {}, { exclude = [] } = {}) {
  const real = new Map();
  for (const [path, mod] of Object.entries(found)) {
    const folder = folderOf(path);
    const node = mod.default;
    if (exclude.includes(folder) || node?.hidden) continue;
    real.set(folder, { ...node, folder, planned: false });
  }

  const out = [];
  for (const [folder, value] of Object.entries(planned)) {
    const base = { title: folder, ...value, folder, id: value.id ?? folder, planned: true };
    if (exclude.includes(folder)) continue;
    if (real.has(folder)) {
      out.push(mergeNode(base, real.get(folder)));
      real.delete(folder);
    } else {
      out.push(base);
    }
  }
  for (const folder of [...real.keys()].sort()) out.push(real.get(folder));
  return out;
}
