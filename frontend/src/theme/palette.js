// Catalogue de couleurs : chaque entrée a une couleur principale (base) et une couleur secondaire (alt).
// Les teintes claires/sombres sont calculées en CSS avec color-mix().
export const PALETTE = {
  vert: { base: '#58cc02', alt: '#1cb0f6' },
  bleu: { base: '#1cb0f6', alt: '#8549ba' },
  violet: { base: '#8549ba', alt: '#ff86d0' },
  orange: { base: '#ff9600', alt: '#ffc800' },
  rouge: { base: '#ff4b4b', alt: '#ff86d0' },
  jaune: { base: '#ffc800', alt: '#ff9600' },
  rose: { base: '#ff86d0', alt: '#8549ba' },
  turquoise: { base: '#00c9a7', alt: '#1cb0f6' },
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
