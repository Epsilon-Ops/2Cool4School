import determinerAdresseReseau from './determiner-adresse-reseau/index.js';
import plageAdressesUtilisables from './plage-adresses-utilisables/index.js';

export default {
  kind: 'notion',
  id: 'adressage-ipv4',
  title: 'III - Adressage IPv4',
  desc: 'Adresses, masques, sous-réseaux et adressage.',
  icon: 'layers',
  color: 'bleu',
  children: [determinerAdresseReseau, plageAdressesUtilisables],
};
