// Registre central des icônes SVG : chaque entrée est une liste de [balise, attributs].
import { NAV_ICONS } from './navIcons.js';
import { SUBJECT_ICONS } from './subjectIcons.js';

export const ICONS = { ...NAV_ICONS, ...SUBJECT_ICONS };
