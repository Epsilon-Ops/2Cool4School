import adressageIpv4 from './adressage-ipv4/index.js';

export default {
  kind: 'chemin',
  id: 'configurer-ipv4',
  title: 'Configurer un réseau IPv4',
  desc: 'Adresses, masques et sous-réseaux.',
  icon: 'route',
  color: 'bleu',
  children: [adressageIpv4],
};
