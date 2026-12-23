import lifapc from './lifapc/index.js';
import liflc from './liflc/index.js';
import liflf from './liflf/index.js';
import bda from './bda/index.js';
import reseaux_sco from './reseaux_sco/index.js';

export default {
  kind: 'discipline',
  id: 'info_scolaire',
  title: 'Matières scolaires',
  desc: '...',
  icon: 'code',
  color: 'titane',
  children: [lifapc, liflc, liflf, bda, reseaux_sco],
};
