// Catalogue de couleurs : chaque entrée a une couleur principale (base) et une couleur secondaire (alt).
// Les teintes claires/sombres sont calculées en CSS avec color-mix().
export const PALETTE = {
  // Teintes d'origine
  vert: { base: '#58cc02', alt: '#1cb0f6' },
  bleu: { base: '#1cb0f6', alt: '#8549ba' },
  violet: { base: '#8549ba', alt: '#ff86d0' },
  orange: { base: '#ff9600', alt: '#ffc800' },
  rouge: { base: '#ff4b4b', alt: '#ff86d0' },
  jaune: { base: '#ffc800', alt: '#ff9600' },
  rose: { base: '#ff86d0', alt: '#8549ba' },
  turquoise: { base: '#00c9a7', alt: '#1cb0f6' },

  // Variations de verts et bleus
  menthe: { base: '#2ee59d', alt: '#00c9a7' },
  emeraude: { base: '#00a86b', alt: '#58cc02' },
  lime: { base: '#a5ed18', alt: '#58cc02' },
  foret: { base: '#238b45', alt: '#00a86b' },
  cyan: { base: '#00d8ff', alt: '#1cb0f6' },
  azur: { base: '#0077ff', alt: '#00d8ff' },
  cobalt: { base: '#2b59c3', alt: '#1cb0f6' },
  marine: { base: '#1b3b6f', alt: '#2b59c3' },

  // Variations de violets et roses
  indigo: { base: '#5c4dff', alt: '#8549ba' },
  lavande: { base: '#a685e2', alt: '#ff86d0' },
  prune: { base: '#6a1b9a', alt: '#8549ba' },
  magenta: { base: '#e0115f', alt: '#ff86d0' },
  framboise: { base: '#d81b60', alt: '#ff4b4b' },
  corail: { base: '#ff6b6b', alt: '#ff9600' },
  saumon: { base: '#ff8e72', alt: '#ffc800' },
  peche: { base: '#ffb085', alt: '#ff86d0' },

  // Variations de jaunes, oranges et rouges
  amande: { base: '#ffdf6b', alt: '#ffc800' },
  citron: { base: '#f7e600', alt: '#a5ed18' },
  ambre: { base: '#ff7b00', alt: '#ffc800' },
  mandarine: { base: '#ff6f00', alt: '#ff9600' },
  vermillon: { base: '#e63946', alt: '#ff9600' },
  carmin: { base: '#b71c1c', alt: '#ff4b4b' },
  bordeaux: { base: '#800020', alt: '#e0115f' },

  // Tons chauds et neutres
  caramel: { base: '#c68b59', alt: '#ff9600' },
  chocolat: { base: '#6f4e37', alt: '#c68b59' },
  sable: { base: '#e6ccb2', alt: '#ffc800' },
  ardoise: { base: '#4a5568', alt: '#1cb0f6' },
  acier: { base: '#718096', alt: '#00c9a7' },
  perle: { base: '#cbd5e0', alt: '#a685e2' },
  anthracite: { base: '#2d3748', alt: '#8549ba' },

// Nuances pastel et douces
  pistache: { base: '#b8e994', alt: '#58cc02' },
  celadon: { base: '#78e08f', alt: '#00c9a7' },
  lagon: { base: '#82ccdd', alt: '#1cb0f6' },
  ciel: { base: '#70a1ff', alt: '#1e90ff' },
  lilas: { base: '#d980fa', alt: '#8549ba' },
  guimauve: { base: '#ffb8b8', alt: '#ff86d0' },
  vanille: { base: '#fff200', alt: '#ffc800' },
  abricot: { base: '#ffbe76', alt: '#ff9600' },

  // Nuances néon et électriques
  fluo_vert: { base: '#39ff14', alt: '#00c9a7' },
  electrique: { base: '#00f5d4', alt: '#1cb0f6' },
  outremer: { base: '#3b3bfe', alt: '#00d8ff' },
  ultraviolet: { base: '#9b5de5', alt: '#f15bb5' },
  neon_rose: { base: '#ff007f', alt: '#ff86d0' },
  laser: { base: '#ff2a6d', alt: '#ffc800' },
  solaire: { base: '#ffe600', alt: '#ff9600' },

  // Pierres précieuses et minéraux
  jade: { base: '#00a36c', alt: '#2ee59d' },
  malachite: { base: '#0bda51', alt: '#238b45' },
  saphir: { base: '#0f52ba', alt: '#00d8ff' },
  topaze: { base: '#ffc87c', alt: '#ff7b00' },
  amethyste: { base: '#9966cc', alt: '#d980fa' },
  rubis: { base: '#e0115f', alt: '#ff4b4b' },
  grenat: { base: '#9b111e', alt: '#ff6b6b' },
  obsidienne: { base: '#1a1a2e', alt: '#5c4dff' },

  // Nature, épices et végétaux
  olive: { base: '#808000', alt: '#a5ed18' },
  mousse: { base: '#4a7c59', alt: '#78e08f' },
  ocean: { base: '#006994', alt: '#00c9a7' },
  petrole: { base: '#004953', alt: '#00d8ff' },
  safran: { base: '#f4c430', alt: '#ff9600' },
  curcuma: { base: '#e59500', alt: '#ffc800' },
  cannelle: { base: '#d2691e', alt: '#ffbe76' },
  terracotta: { base: '#e2725b', alt: '#ff8e72' },
  paprika: { base: '#cc3300', alt: '#ff6f00' },
  aubergine: { base: '#472c4c', alt: '#8549ba' },
  myrtille: { base: '#4f86f7', alt: '#8549ba' },

  // Métaux et neutres modernes
  or: { base: '#ffd700', alt: '#ff9600' },
  cuivre: { base: '#b87333', alt: '#ffbe76' },
  bronze: { base: '#cd7f32', alt: '#ffc800' },
  argent: { base: '#bdc3c7', alt: '#70a1ff' },
  titane: { base: '#878681', alt: '#00c9a7' },
  craie: { base: '#f5f6fa', alt: '#1cb0f6' },

  // Univers Cyberpunk, Glitch & Synthwave
  cyberpunk: { base: '#fcee0a', alt: '#00f0ff' },
  synthwave: { base: '#ff2a85', alt: '#7928ca' },
  hologramme: { base: '#70f8ba', alt: '#ca6ce6' },
  plasma: { base: '#ff0055', alt: '#00ddff' },
  matrix: { base: '#00ff41', alt: '#008f11' },
  glitch: { base: '#00fff9', alt: '#ff00c1' },
  hyperdrive: { base: '#4d00ff', alt: '#ff007f' },
  radioactif: { base: '#ccff00', alt: '#00e676' },
  vapeur: { base: '#ff71ce', alt: '#01cdfe' },

  // Cosmos, Espace & Phénomènes Célestes
  nebuleuse: { base: '#6b2cf5', alt: '#ff4ecd' },
  supernova: { base: '#ff5e00', alt: '#ffe100' },
  aurore_boreale: { base: '#00ffa3', alt: '#7000ff' },
  eclipse: { base: '#120458', alt: '#ff9e00' },
  quasar: { base: '#00b4d8', alt: '#ff006e' },
  cosmos: { base: '#240046', alt: '#9d4edd' },
  poussiere_etoile: { base: '#e0aaff', alt: '#5a189a' },
  mars: { base: '#c1440e', alt: '#ff9e00' },
  venus: { base: '#e3bb76', alt: '#ff6b6b' },
  abysse: { base: '#03045e', alt: '#00b4d8' },

  // Gastronomie, Cocktails & Gourmandises
  matcha: { base: '#88b04b', alt: '#d4fc79' },
  yuzu: { base: '#f9f871', alt: '#ff9671' },
  wasabi: { base: '#aacc00', alt: '#55a630' },
  bubblegum: { base: '#ff70a6', alt: '#70d6ff' },
  barbe_a_papa: { base: '#ff99c8', alt: '#a9def9' },
  grenadine: { base: '#d90429', alt: '#ff758f' },
  mojito: { base: '#38b000', alt: '#9ef01a' },
  blue_curacao: { base: '#0096c7', alt: '#48cae4' },
  espresso: { base: '#3d251e', alt: '#d4a373' },
  tiramisu: { base: '#bc6c25', alt: '#dda15e' },
  miel: { base: '#f77f00', alt: '#fcbf49' },
  pitaya: { base: '#ff0a54', alt: '#ff7096' },

  // Alchimie, Magie & Fantastique
  ectoplasme: { base: '#80ffdb', alt: '#5390d9' },
  mana: { base: '#0077b6', alt: '#90e0ef' },
  elixir: { base: '#b5179e', alt: '#f72585' },
  dragon: { base: '#d00000', alt: '#ffba08' },
  phenix: { base: '#ff4800', alt: '#ffaa00' },
  licorne: { base: '#ff85a1', alt: '#72efdd' },
  fee: { base: '#cdb4db', alt: '#ffc8dd' },
  sortilege: { base: '#3c096c', alt: '#ff9e00' },
  poison: { base: '#7209b7', alt: '#39ff14' },

  // Pigments Historiques & Beaux-Arts
  klein: { base: '#002fa7', alt: '#00d8ff' },
  zinzolin: { base: '#6c0ba9', alt: '#ff4ecd' },
  cinabre: { base: '#e34234', alt: '#ffb703' },
  ocre: { base: '#cc7722', alt: '#f4a261' },
  sepia: { base: '#704214', alt: '#e9c46a' },
  garance: { base: '#9e1b32', alt: '#ff5c8a' },
  indigo_pastel: { base: '#669bbc', alt: '#fdf0d5' },
  chartreuse: { base: '#7fff00', alt: '#00c9a7' },
  incarnat: { base: '#ff4d6d', alt: '#ffb3c1' },
  celeste: { base: '#4cc9f0', alt: '#4361ee' },

  // Nature Insolite, Volcans & Faune
  magma: { base: '#ff2400', alt: '#ff9100' },
  glacier: { base: '#a2d2ff', alt: '#0077b6' },
  flamant: { base: '#fc6c85', alt: '#ff9ebb' },
  paon: { base: '#005f73', alt: '#0a9396' },
  cameleon: { base: '#52b788', alt: '#f72585' },
  scarabee: { base: '#1b4332', alt: '#40916c' },
  meduse: { base: '#7400b8', alt: '#64dfdf' },
  tournesol: { base: '#ffb703', alt: '#fb8500' },
  cactus: { base: '#2d6a4f', alt: '#95d5b2' },
  brume: { base: '#8d99ae', alt: '#edf2f4' },

  // Pierres Rares & Matériaux Précieux
  opale: { base: '#a8dadc', alt: '#ffafcc' },
  lapis_lazuli: { base: '#26619c', alt: '#ffd166' },
  tourmaline: { base: '#ff007f', alt: '#00f5d4' },
  quartz_rose: { base: '#f4acb7', alt: '#ffcad4' },
  onyx: { base: '#141414', alt: '#00f5d4' },
  nacre: { base: '#f8edeb', alt: '#fec5bb' },
  platine: { base: '#e5e5e5', alt: '#4cc9f0' },
  mercure: { base: '#adb5bd', alt: '#6c757d' },
  rouille: { base: '#b7410e', alt: '#e07a5f' }
};


const INK_DARK = '#1b1b1b';

const channel = (c) => {
  const v = c / 255;
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};

export function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

// Choisit le texte noir ou blanc qui offre le meilleur contraste sur la couleur de fond.
export function readableOn(hex) {
  const L = luminance(hex);
  const contrastWhite = 1.05 / (L + 0.05);
  const contrastDark = (L + 0.05) / (luminance(INK_DARK) + 0.05);
  return contrastDark > contrastWhite ? INK_DARK : '#ffffff';
}

export const paletteOf = (key) => PALETTE[key] ?? PALETTE.vert;

export function gemStyle(palette = PALETTE.vert) {
  return {
    '--c': palette.base,
    '--c2': palette.alt,
    '--ink-on': readableOn(palette.base),
  };
}
