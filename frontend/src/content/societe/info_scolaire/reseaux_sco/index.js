export default {
  kind: 'sujet',
  id: 'reseaux_sco',
  title: 'Réseaux Scolaires',
  desc: 'Les fondamentaux des réseaux informatiques : protocoles, adressage IP, routage, équipements réseau, sécurité et communication entre machines.',
  icon: 'wifi',
  color: 'lapis_lazuli',

  // Dossiers prévus (pas encore créés). Clé = nom du dossier futur.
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
          icon: 'layer',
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
            icon: 'grid_2x2', // ou 'split' / 'layout-grid'
            color: 'blue_curacao', // base: '#0096c7', alt: '#48cae4'
        },
        A03_reseaux_sco: {
            kind: 'chemin',
            id: 'decrypter-commutation-couche-liaison',
            title: 'Décrypter la commutation et la couche Liaison (Ethernet/ARP)',
            desc: 'Comprendre comment les commutateurs (switches) acheminent les trames via les adresses MAC et résolvent la correspondance IP/MAC avec le protocole ARP.',
            icon: 'cable', // ou 'ethernet_port' / 'arrow_left_right'
            color: 'plasma', // base: '#00b4d8', alt: '#ff006e'
        },
        A04_reseaux_sco: {
            kind: 'chemin',
            id: 'analyser-protocoles-transport-tcp-udp',
            title: 'Analyser les protocoles de transport (TCP vs UDP)',
            desc: 'Différencier la communication fiable orientée connexion (poignée de main TCP, contrôle de flux) de l\'envoi rapide sans connexion (UDP) selon les besoins des applications.',
            icon: 'git_compare', // ou 'scale' / 'arrow_up_down'
            color: 'cyan', // base: '#00d8ff', alt: '#1cb0f6'
        },
        A05_reseaux_sco: {
            kind: 'chemin',
            id: 'configurer-services-reseau-dhcp-dns',
            title: 'Configurer les services réseau fondamentaux (DHCP & DNS)',
            desc: 'Automatiser l\'attribution des paramètres réseau aux clients (DHCP) et assurer la résolution des noms de domaine en adresses IP (DNS).',
            icon: 'gear', // ou 'book_key' / 'globe_lock'
            color: 'émeraude', // base: '#00c9a7', alt: '#1cb0f6'
        },
      },
    },
    '02_reseaux_sco': {
      kind: 'branche',
      id: '02_reseaux_sco',
      title: 'Planification et Segmentation de réseaux',
      desc: 'Concevoir l\'architecture logique d\'un réseau d\'établissement, isoler les flux par VLAN (administration, pédagogie, invités), définir les plans d\'adressage et organiser le routage inter-VLAN.',
      icon: 'layer', // ou 'boxes' / 'workflow' / 'network'
      color: 'amethyste', // base: '#9966cc', alt: '#d980fa'
      children : {
        B01_reseaux_sco: {
          kind: 'chemin',
          id: 'eliminer-boucles-commutation-stp',
          title: 'Éliminer les boucles de commutation (Spanning Tree / STP)',
          desc: 'Prévenir les tempêtes de diffusion et garantir la redondance des liens physiques entre commutateurs grâce au protocole STP et à l\'agrégation de liens (EtherChannel/LACP).',
          icon: 'closed', // ou 'shield_check' / 'merge' / 'unplug'
          color: 'corail', // base: '#ff6b6b', alt: '#ff9600'
        },
      }
    },
  },
};
