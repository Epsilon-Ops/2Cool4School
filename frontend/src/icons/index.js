// Registre central des icônes SVG : chaque entrée est une liste de [balise, attributs].
import { NAV_ICONS } from './_navIcons.js';
import { SUBJECT_ICONS } from './_subjectIcons.js';
import { GEAR_ICONS } from './_gearIcons.js';
import { CODE_ICONS } from './_codeIcons.js';
import { ALPHABET_ICONS } from './_alphabetIcons.js';

export const ICONS = {
    ...NAV_ICONS,
    ...SUBJECT_ICONS,
    ...GEAR_ICONS,
    ...CODE_ICONS,
    ...ALPHABET_ICONS,
};
