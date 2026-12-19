// Générateur d'exercices IPv4 : chaque appel produit une adresse et un masque différents.
const rnd = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const PREFIXES = [8, 16, 24, 25, 26, 27];

export const toDotted = (n) => [24, 16, 8, 0].map((shift) => (n >>> shift) & 255).join('.');

export const toInt = (str) => {
  const parts = String(str).trim().split('.').map(Number);
  if (parts.length !== 4 || parts.some((p) => !Number.isInteger(p) || p < 0 || p > 255)) {
    return null;
  }
  return ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
};

const maskFromPrefix = (prefix) => (0xffffffff << (32 - prefix)) >>> 0;

export function generateNetworkExercise() {
  const prefix = PREFIXES[rnd(0, PREFIXES.length - 1)];
  const mask = maskFromPrefix(prefix);

  let first;
  do {
    first = rnd(1, 223);
  } while (first === 127);

  const ip = ((first << 24) | (rnd(0, 255) << 16) | (rnd(0, 255) << 8) | rnd(0, 255)) >>> 0;
  const network = (ip & mask) >>> 0;

  return {
    ip: toDotted(ip),
    mask: toDotted(mask),
    prefix,
    network: toDotted(network),
  };
}

export function checkAnswer(answer, exercise) {
  const value = toInt(answer);
  return value !== null && value === toInt(exercise.network);
}
