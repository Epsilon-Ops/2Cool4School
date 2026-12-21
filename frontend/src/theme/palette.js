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

// Nuances poudrées, sourdes et rétro (très tendance en UI moderne)
  matcha: { base: '#8ba888', alt: '#b8e994' },
  sauge: { base: '#9caf88', alt: '#78e08f' },
  eucalyptus: { base: '#5f8575', alt: '#2ee59d' },
  argile: { base: '#b66a50', alt: '#e2725b' },
  rouille: { base: '#a04000', alt: '#ff7b00' },
  ocre: { base: '#cc7722', alt: '#f4c430' },
  moutarde: { base: '#d4ac0d', alt: '#fff200' },
  vieux_rose: { base: '#c08081', alt: '#ffb8b8' },
  mauve_poudre: { base: '#b39eb5', alt: '#d980fa' },
  lin: { base: '#faf0e6', alt: '#c68b59' },

  // Duos contrastés et audacieux (associations complémentaires ou triadiques)
  cyberpunk: { base: '#f72585', alt: '#4cc9f0' },
  vapour: { base: '#7209b7', alt: '#00f5d4' },
  tropical: { base: '#ff5400', alt: '#00b4d8' },
  abyssal: { base: '#03045e', alt: '#ff007f' },
  venin: { base: '#70e000', alt: '#7209b7' },
  plasma: { base: '#ff0a54', alt: '#ffbe0b' },
  aurora: { base: '#00bbf9', alt: '#00f5d4' },
  mangue_piment: { base: '#ff9e00', alt: '#d00000' },

  // Univers cosmique, minéral rare et nocturne
  nebuleuse: { base: '#3c096c', alt: '#ff86d0' },
  cosmos: { base: '#10002b', alt: '#9b5de5' },
  eclipse: { base: '#242423', alt: '#f5cb5c' },
  lune: { base: '#e8eddf', alt: '#70a1ff' },
  opale: { base: '#a8dadc', alt: '#ffb8b8' },
  quartz: { base: '#f7cad0', alt: '#9966cc' },
  lapis: { base: '#26619c', alt: '#ffd700' },
  ambre_gris: { base: '#8d99ae', alt: '#ef233c' },

  // Gastronomie, botanique et pigments historiques
  wasabi: { base: '#7ab800', alt: '#f7e600' },
  myrtille_sauvage: { base: '#3d348b', alt: '#f18701' },
  figue: { base: '#5e3023', alt: '#d980fa' },
  miel: { base: '#eba83a', alt: '#ffdf6b' },
  cacao: { base: '#3c1518', alt: '#d2691e' },
  hibiscus: { base: '#b5179e', alt: '#ffbe76' },
  lavandin: { base: '#7b2cbf', alt: '#82ccdd' },
  chartreuse: { base: '#dfff00', alt: '#00a86b' },
  vermillon_chine: { base: '#e34234', alt: '#ffd700' },
  bleu_klein: { base: '#002fa7', alt: '#00d8ff' },

  // Neutres organiques et industriels
  beton: { base: '#95a5a6', alt: '#ff6b6b' },
  charbon: { base: '#121212', alt: '#39ff14' },
  ivoire: { base: '#fffff0', alt: '#cd7f32' },
  taupe: { base: '#483c32', alt: '#e6ccb2' },
  galet: { base: '#a39e93', alt: '#00c9a7' },
  plomb: { base: '#333533', alt: '#e59500' },
  albâtre: { base: '#edeae0', alt: '#5c4dff' },
  terre_ombre: { base: '#3b2f2f', alt: '#ff9600' },
  pecan: { base:'#ff5e00', alt:'#8400ff' }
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
