export default {
  kind: 'sujet',
  id: 'reseaux_sco',
  title: 'Réseaux Scolaires',
  desc: '...',
  icon: 'wifi',
  color: 'anthracite',

  // Dossiers prévus (pas encore créés). Clé = nom du dossier futur.
  /*
  --- Matières Scolaires >> Matières Informatiques >> Réseaux >> Bases de Réseaux [Comprendre les modèles et protocoles]
    <-> [-] Identifier les topologies réseau (étoile, maillée, bus) et les supports de transmission (cuivre RJ45, fibre optique, Wi-Fi).
    <-> [-] Maîtriser les couches des modèles OSI (7 couches) et TCP/IP (4 couches).
    <-> [-] Comprendre le processus d'encapsulation et de désencapsulation des données (bits, trames, paquets, segments).
    <-> [-] Différencier les protocoles de transport TCP (fiable, orienté connexion) et UDP (rapide, sans connexion) ainsi que leurs numéros de ports courants.
    <-> [-] Comprendre le rôle et le fonctionnement des adresses physiques (MAC) et du protocole ARP.

  --- Matières Scolaires >> Matières Informatiques >> Réseaux >> Bases de Réseaux [xxx]

  */
  children: {
    '01_reseaux_sco': {
      kind: 'branche',
      id: '01_reseaux_sco',
      title: 'Bases des Réseaux',
      desc: 'Comprendre la base des réseaux, les protocoles, adresses et autres.',
      icon: 'network',
      color: 'craie',
      children: {
        A01_reseaux_sco: {
          kind: 'chemin',
          id: 'comprendre-modeles',
          title: 'Comprendre les modèles et protocoles',
          desc: 'Assimiler les règles de communication entre machines, le fonctionnement physique des supports et l\'encapsulation des données.',
          icon: 'route',
          color: 'craie',
          children: {
            'I-A01_reseaux_sco': {
              kind: 'competence',
              id: 'identifier-topologie-reseau',
              title: 'Les différentes topologies réseau',
              desc: 'Identifier les topologies réseau (étoile, maillée, bus) et les supports de transmission (cuivre RJ45, fibre optique, Wi-Fi).',
              icon: 'target',
              color: 'bleu',
            },
            'II-A01_reseaux_sco': {
              kind: 'competence',
              id: 'maitriser-couches-osi-tcpip',
              title: 'Les modèles OSI et TCP/IP',
              desc: 'Maîtriser les couches des modèles OSI (7 couches) et TCP/IP (4 couches), leurs rôles respectifs et les protocoles associés.',
              icon: 'layer',
              color: 'violet',
            },
            'III-A01_reseaux_sco': {
              kind: 'competence',
              id: 'encapsulation-decapsulation',
              title: 'Encapsulation et Décapsulation',
              desc: 'Comprendre le processus d\'encapsulation et de décapsulation des données (PDU : données, segments, paquets, trames, bits) à travers les couches réseau.',
              icon: 'package',
              color: 'vert',
            },
            'IV-A01_reseaux_sco': {
              kind: 'competence',
              id: 'comparer-protocoles-tcp-udp',
              title: 'Différence entre TCP et UDP',
              desc: 'Distinguer TCP (orienté connexion, fiable, contrôle de flux) et UDP (sans connexion, rapide, faible latence) selon leurs usages.',
              icon: 'compare_arrow_box',
              color: 'orange',
            },
            'V-A01_reseaux_sco': {
              kind: 'competence',
              id: 'maitriser-adresses-mac-arp',
              title: 'Adresses MAC et Protocole ARP',
              desc: 'Comprendre la structure d\'une adresse physique MAC (OUI, NIC) et le fonctionnement du protocole ARP pour la résolution d\'adresses IP en MAC.',
              icon: 'cpu',
              color: 'cyan',
            },
          },
        },
        A02_reseaux_sco: {
          kind: 'chemin',
          id: 'ip_sous_reseaux',
          title: 'Maîtriser l\'adressage IP et le découpage en sous-réseaux',
          desc: 'Identifier de manière unique les équipements sur un réseau et segmenter logiquement l\'espace d\'adressage pour optimiser la gestion du trafic.',
          icon: 'code',
          color: 'indigo',
          children: {},
        },
        A03_reseaux_sco: {
          kind: 'chemin',
          id: 'commutation_routage',
          title: 'Commutation et routage',
          desc: 'Comprendre la commutation et le routage : acheminer les données d\'un point à un autre, en LAN comme en WAN',
          icon: 'route',
          color: 'corail',
          children: {},
        },
        A04_reseaux_sco: {
          kind: 'chemin',
          id: 'services_reseau_fondamentaux',
          title: 'Services réseau fondamentaux',
          desc: 'Découvrir les protocoles applicatifs indispensables qui automatisent la configuration des machines et facilitent l\'accès aux ressources (DHCP, DNS, HTTP/HTTPS)',
          icon: 'server',
          color: 'emeraude',
          children: {},
        },
        A05_reseaux_sco: {
          kind: 'chemin',
          id: 'diagnostic_depannage_reseau',
          title: 'Diagnostiquer et dépanner une connectivité',
          desc: 'Utiliser les outils et commandes de base pour tester la disponibilité d\'un hôte, tracer le chemin des paquets et identifier l\'origine d\'une panne réseau.',
          icon: 'warning_zoom',
          color: 'ambre',
          children: {},
        },
        A06_reseaux_sco: {
          kind: 'chemin',
          id: 'securite_base_reseaux',
          title: 'Sécurité de base des réseaux',
          desc: 'Appréhender les vulnérabilités courantes liées aux communications et comprendre le rôle des premiers mécanismes de protection (pare-feu, filtrage, chiffrement).',
          icon: 'shield_check',
          color: 'rubis',
          children: {},
        },
      },
    },
  },
};
