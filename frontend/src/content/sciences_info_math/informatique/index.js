// Discipline « Informatique ».
//
// Ce fichier liste les sujets prévus. Chaque sujet s'affiche tout de suite avec les valeurs
// écrites ici. Dès que tu crées son dossier avec son index.js, ses valeurs réelles remplacent
// celles d'ici, et tu peux aussi prévoir ses branches, chemins et compétences dans ce même format.
import { buildChildren } from '../../tree.js';

const found = import.meta.glob('./*/index.js', { eager: true });

export default {
  kind: 'discipline',
  id: 'informatique',
  title: 'Informatique',
  desc: 'Étudier les systèmes informatiques, leur conception, leur fonctionnement et leurs usages.',
  icon: 'code',
  color: 'vert',

  children: buildChildren(found, {
    cybersecurite: {
      kind: 'sujet',
      id: 'cybersecurite',
      title: 'Cybersécurité',
      desc: 'Défense, analyse des risques, sécurité.',
      icon: 'shield',
      color: 'rouge',
    },

    reseaux_sco: {
      kind: 'sujet',
      id: 'reseaux_sco',
      title: 'Réseaux Scolaires',
      desc: 'Les fondamentaux des réseaux informatiques : protocoles, adressage IP, routage, équipements réseau, sécurité et communication entre machines.',
      icon: 'wifi',
      color: 'lapis_lazuli',

      children: {
        '01_reseaux_sco': {
          kind: 'branche',
          id: '01_reseaux_sco',
          title: 'Bases des Réseaux',
          desc: 'Comprendre le fonctionnement d\'un réseau local (LAN), l\'adressage IP, les protocoles fondamentaux (TCP/IP, DNS, DHCP) et le rôle des équipements d\'interconnexion (switch, routeur).',
          icon: 'git_fork',
          color: 'celeste',
          children: {
            A01_reseaux_sco: {
              kind: 'chemin',
              id: 'modeles-protocoles',
              title: 'Comprendre les modèles et protocoles',
              desc: 'Découvrir les couches des modèles OSI et TCP/IP, l\'encapsulation des données et le rôle des protocoles essentiels (HTTP, DNS, DHCP, ARP) dans la communication réseau.',
              icon: 'layers',
              color: 'mana',
              children: {
                'I-A01_reseaux_sco': {
                  kind: 'competence',
                  id: 'determiner-adresse-reseau',
                  title: 'Déterminer une adresse réseau',
                  desc: 'À partir d’une adresse IPv4 et d’un masque, déterminer le réseau auquel appartient une machine.',
                  icon: 'binary',
                  color: 'azur',
                },
              },
            },
            A02_reseaux_sco: {
              kind: 'chemin',
              id: 'maitriser-adressage-ip-sous-reseaux',
              title: 'Maîtriser l\'adressage IP et le découpage en sous-réseaux',
              desc: 'Identifier de manière unique les équipements sur un réseau et segmenter logiquement l\'espace d\'adressage pour optimiser la gestion du trafic.',
              icon: 'grid_2x2',
              color: 'blue_curacao',
            },
            A03_reseaux_sco: {
              kind: 'chemin',
              id: 'decrypter-commutation-couche-liaison',
              title: 'Décrypter la commutation et la couche Liaison (Ethernet/ARP)',
              desc: 'Comprendre comment les commutateurs (switches) acheminent les trames via les adresses MAC et résolvent la correspondance IP/MAC avec le protocole ARP.',
              icon: 'cable',
              color: 'plasma',
            },
            A04_reseaux_sco: {
              kind: 'chemin',
              id: 'analyser-protocoles-transport-tcp-udp',
              title: 'Analyser les protocoles de transport (TCP vs UDP)',
              desc: 'Différencier la communication fiable orientée connexion (poignée de main TCP, contrôle de flux) de l\'envoi rapide sans connexion (UDP) selon les besoins des applications.',
              icon: 'git_compare',
              color: 'cyan',
            },
            A05_reseaux_sco: {
              kind: 'chemin',
              id: 'configurer-services-reseau-dhcp-dns',
              title: 'Configurer les services réseau fondamentaux (DHCP & DNS)',
              desc: 'Automatiser l\'attribution des paramètres réseau aux clients (DHCP) et assurer la résolution des noms de domaine en adresses IP (DNS).',
              icon: 'gear',
              color: 'emeraude',
            },
          },
        },

        '02_reseaux_sco': {
          kind: 'branche',
          id: '02_reseaux_sco',
          title: 'Planification et Segmentation de réseaux',
          desc: 'Concevoir l\'architecture logique d\'un réseau d\'établissement, isoler les flux par VLAN (administration, pédagogie, invités), définir les plans d\'adressage et organiser le routage inter-VLAN.',
          icon: 'layers',
          color: 'amethyste',
          children: {
            B01_reseaux_sco: {
              kind: 'chemin',
              id: 'eliminer-boucles-commutation-stp',
              title: 'Éliminer les boucles de commutation (Spanning Tree / STP)',
              desc: 'Prévenir les tempêtes de diffusion et garantir la redondance des liens physiques entre commutateurs grâce au protocole STP et à l\'agrégation de liens (EtherChannel/LACP).',
              icon: 'closed',
              color: 'corail',
            },
          },
        },
      },
    },

    programmation: {
      kind: 'sujet',
      id: 'programmation',
      title: 'Programmation',
      desc: 'Langages, algorithmes, architecture logicielle.',
      icon: 'code',
      color: 'orange',
    },

    systemes: {
      kind: 'sujet',
      id: 'systemes',
      title: 'Systèmes',
      desc: 'OS, Linux, administration, virtualisation.',
      icon: 'layers',
      color: 'jaune',
    },

    intelligence_artificielle: {
      kind: 'sujet',
      id: 'intelligence_artificielle',
      title: 'Intelligence Artificielle',
      desc: 'Machine Learning, modèles, applications.',
      icon: 'brain',
      color: 'magenta',
    },

    donnees: {
      kind: 'sujet',
      id: 'donnees',
      title: 'Données',
      desc: 'Bases de données, analyse, traitement.',
      icon: 'database',
      color: 'violet',
    },
  }),
};
