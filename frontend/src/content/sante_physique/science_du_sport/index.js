import { buildChildren } from '../../tree.js';

const found = import.meta.glob('./*/index.js', { eager: true });

export default {
    kind: 'discipline',
    id: 'science_du_sport',
    title: 'Science du Sport',
    desc: 'Analyser la physiologie de l’effort, l’optimisation des performances et les mécanismes de récupération.',
    icon: 'compass',
    color: 'corail',

  children: buildChildren(found, {
    san_phy_biomecanique: {
      kind: 'sujet',
      id: 'san_phy_biomecanique',
      title: 'Biomécanique',
      desc: 'Étudier les forces, les leviers et les lois physiques appliqués aux mouvements du corps humain.',
      icon: 'gear',
      color: 'acier',
      children: {
        san_phy_bio_trauma: {
          kind: 'branche',
          id: 'san_phy_bio_trauma',
          title: 'Traumatologie et Réathlétisation',
          desc: 'Comprendre les blessures liées à l’effort, sécuriser la guérison et préparer le retour au sport.',
          icon: 'bandage',
          color: 'ambre',
        },
        san_phy_bio_anatomie: {
          kind: 'branche',
          id: 'san_phy_bio_anatomie',
          title: 'Anatomie Fonctionnelle',
          desc: 'Relier la structure des os, articulations et muscles au mouvement réel pour comprendre comment le corps agit.',
          icon: 'scan',
          color: 'perle',
        },
        san_phy_bio_posturo: {
          kind: 'branche',
          id: 'san_phy_bio_posturo',
          title: 'Posturologie et Podologie du Sport',
          desc: 'Analyser l’équilibre postural, les appuis au sol et la dynamique du pied pour optimiser le geste et prévenir les douleurs.',
          icon: 'footprint',
          color: 'sable',
        },
      }
    },
    san_phy_physio_effort: {
      kind: 'sujet',
      id: 'san_phy_physio_effort',
      title: 'Physiologie de l\'effort',
      desc: 'Comprendre les réactions cardiovasculaires, respiratoires et musculaires du corps face à l’exercice.',
      icon: 'thunder_classic',
      color: 'vermillon',
      children: {
        san_phy_respir: {
          kind: 'branche',
          id: 'san_phy_respir',
          title: 'Cardiologie et Physiologie Respiratoire',
          desc: 'Comprendre le fonctionnement du cœur, de la circulation sanguine et des échanges gazeux au repos comme à l’effort.',
          icon: 'heart',
          color: 'carmin',
        },
        san_phy_exerc: {
          kind: 'branche',
          id: 'san_phy_exerc',
          title: 'Biochimie de l\'Exercice',
          desc: 'Explorer les filières énergétiques, la production d’ATP et les réactions moléculaires liées à la contraction musculaire.',
          icon: 'flask',
          color: 'emeraude',
        },
      }
    },
    san_phy_sprint: {
      kind: 'sujet',
      id: 'san_phy_sprint',
      title: 'Logique du Sprint',
      desc: 'Maîtriser l’accélération maximale, la puissance explosive et l’enchaînement des foulées sur courte distance.',
      icon: 'thunder_classic',
      color: 'or',
      children: {
        san_sprint_phases: {
          kind: 'branche',
          id: 'san_sprint_phases',
          title: 'Phases de Course',
          desc: 'Décortiquer le départ en starting-blocks, l’accélération, la vitesse maximale et le maintien de fin de course.',
          icon: 'route',
          color: 'safran',
        },
        san_sprint_starts: {
          kind: 'branche',
          id: 'san_sprint_starts',
          title: 'Starting-Blocks',
          desc: 'Maîtriser le réglage des cales, la mise en tension au « Prêts » et l’angle de poussée pour exploser au coup de feu.',
          icon: 'timer_classic',
          color: 'mojito',
        },
        san_sprint_technique: {
          kind: 'branche',
          id: 'san_sprint_technique',
          title: 'Technique et Foulée',
          desc: 'Optimiser la posture, l’action des bras, le griffé au sol et le cycle de jambes pour maximiser la vitesse.',
          icon: 'repeat_classic',
          color: 'yuzu',
        },
        san_sprint_epreuves: {
          kind: 'branche',
          id: 'san_sprint_epreuves',
          title: 'Épreuves',
          desc: 'Comparer les exigences du 60m, 100m, 20 m et 400m — virages, filières énergétiques et gestion tactique.',
          icon: 'flag_tier',
          color: 'wasabi',
        },
        san_sprint_reglementations: {
          kind: 'branche',
          id: 'san_sprint_reglementations',
          title: 'Réglementation',
          desc: 'Maîtriser les règles officielles du départ, du temps de réaction, des faux départs et du respect des couloirs.',
          icon: 'whistle',
          color: 'fee',
        },
      }
    },
     san_phy_methode: {
      kind: 'sujet',
      id: 'san_phy_methode',
      title: 'Méthodologie de l\'Entraînement',
      desc: 'Structurer la programmation, gérer la charge de travail et planifier les cycles pour progresser durablement.',
      icon: 'layer',
      color: 'rouge',
      children: {
        san_phy_mobil: {
          kind: 'branche',
          id: 'san_phy_mobil',
          title: 'Mobilité, Souplesse et Fasciathérapie',
          desc: 'Libérer les tensions tissulaires, gagner en amplitude articulaire et restaurer la fluidité globale des mouvements.',
          icon: 'flower_wide',
          color: 'lilas',
        },
        san_phy_explosivite: {
          kind: 'branche',
          id: 'san_phy_explosivite',
          title: 'Pliométrie et Explosivité',
          desc: 'Développer le cycle étirement-détente, la réactivité des tendons et la détente pour libérer un maximum de puissance.',
          icon: 'fire_classic',
          color: 'grenat',
        },
      }
    },
    san_phy_nutrition: {
      kind: 'sujet',
      id: 'san_phy_nutrition',
      title: 'Nutrition et Hydratation du Sportif',
      desc: 'Caler ses apports en glucides, protéines et électrolytes avant, pendant et après l’effort pour soutenir la performance.',
      icon: 'droplet_classic',
      color: 'lime',
    },
    san_phy_neuro: {
      kind: 'sujet',
      id: 'san_phy_neuro',
      title: 'Neurosciences et Contrôle Moteur',
      desc: 'Comprendre comment le cerveau et le système nerveux pilotent la coordination, les réflexes et l’apprentissage du geste.',
      icon: 'brain',
      color: 'aubergine',
    },
    san_phy_psycho: {
      kind: 'sujet',
      id: 'san_phy_psycho',
      title: 'Psychologie du Sport',
      desc: 'Développer sa concentration, gérer la pression et renforcer sa motivation pour aborder la performance avec sérénité.',
      icon: 'eye',
      color: 'prune',
    },
    san_phy_tech: {
      kind: 'sujet',
      id: 'san_phy_tech',
      title: 'Technologie et Data Science du Sport',
      desc: 'Exploiter les capteurs, les algorithmes et l’analyse de données pour mesurer et affiner les performances.',
      icon: 'cpu_classic',
      color: 'cyan',
    },
    san_phy_ethique: {
      kind: 'sujet',
      id: 'san_phy_ethique',
      title: 'Éthique et Réglementation',
      desc: 'Comprendre les règles antidopage, les cadres juridiques et les principes déontologiques du sport et de la santé.',
      icon: 'file_classic',
      color: 'nacre',
    },
    san_phy_haltero: {
      kind: 'sujet',
      id: 'san_phy_haltero',
      title: 'Haltérophilie et Force Athlétique',
      desc: 'Maîtriser les mouvements olympiques et les trois mouvements de force pour développer la puissance et la force maximale',
      icon: 'dumbbell',
      color: 'rouille',
    },
    san_phy_combat: {
      kind: 'sujet',
      id: 'san_phy_combat',
      title: 'Logique des Sports de Combat',
      desc: 'Comprendre la gestion de la distance, du rythme et des rapports de force dans l’opposition directe.',
      icon: 'punch',
      color: 'grenat',
    },
  })
}

/*
- Santé Physique >> Sciences du Sport >> Biomécanique >> Traumatologie et réathlétisation

- Santé Physique >> Sciences du Sport >> Biomécanique >> Anatomie fonctionnelle

- Santé Physique >> Sciences du Sport >> Biomécanique >> Posturologie et podologie du sport

- Santé Physique >> Sciences du Sport >> Physiologie de l'effort >> Cardiologie et physiologie respiratoire

- Santé Physique >> Sciences du Sport >> Physiologie de l'effort >> Biochimie de l'exercice

- Santé Physique >> Sciences du Sport >> Logique du sprint >>

- Santé Physique >> Sciences du Sport >> Méthodologie de l'entraînement >> Mobilité, souplesse et fasciathérapie >>

- Santé Physique >> Sciences du Sport >> Méthodologie de l'entraînement >> Pliométrie et explosivité >>

- Santé Physique >> Sciences du Sport >> Nutrition et hydratation du sportif >> 

- Santé Physique >> Sciences du Sport >> Neurosciences et contrôle moteur >> 

- Santé Physique >> Sciences du Sport >> Psychologie du Sport >> 

- Santé Physique >> Sciences du Sport >> Technologie et Data Science du Sport >> 

- Santé Physique >> Sciences du Sport >> Éthique et Réglementation >> 

- Santé Physique >> Sciences du Sport >> Haltérophilie et Force Athlétique >>

- Santé Physique >> Sciences du Sport >> Logique des sports de combat >>

- Santé Physique >> Sciences du Sport >> Génie des matériaux et équipement sportif >>

- Santé Physique >> Sciences du Sport >> Croissance et sport chez l'enfant et l'adolescent >>

- 

Santé Physique >> Sciences du Sport >> Vieillissement et master athlètes >>
Santé Physique >> Sciences du Sport >> Handisport et parasport >>

Santé Physique >> Sciences du Sport >> Logique du sport féminim >>
*/

/*

1. Découpage chronologique et structure d'une course de sprint

Santé Physique >> Sciences du Sport >> Logique du sprint >> Phases de la course >> Temps de réaction (traitement du signal sonore, latence neuromusculaire, anticipation vs réaction pure)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Phases de la course >> Mise en action et poussée initiale (premiers appuis au sortir des blocs, inclinaison du corps, triple extension)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Phases de la course >> Phase d'accélération pure (0 à 30m : redressement progressif du tronc, orientation horizontale des forces, fréquence d'appui)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Phases de la course >> Phase de transition (30 à 60m : passage de la poussée horizontale au rebond vertical, ouverture de la foulée)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Phases de la course >> Phase de vitesse maximale (60 à 80m : maintien de la vélocité de pointe, cycle avant, élasticité tendineuse, relâchement)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Phases de la course >> Phase de décélération / résistance à la vitesse (80 à 100m+ : lutte contre la chute de fréquence et d'amplitude, gestion de la fatigue nerveuse)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Phases de la course >> Fin de course et franchissement de la ligne (dip / cassé du buste sur le torse, maintien de la vitesse jusqu'après la ligne)


2. Technique des starting-blocks et du départ

Santé Physique >> Sciences du Sport >> Logique du sprint >> Starting-blocks >> Réglage géométrique des cales (distance par rapport à la ligne, écartement entre les blocs, inclinaison des pédales selon la morphologie)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Starting-blocks >> Choix du pied avant (pied d'impulsion vs pied de coordination, répartition des forces avant/arrière)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Starting-blocks >> Commandement « À vos marques » (placement des mains, alignement tête-rachis, pré-tension)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Starting-blocks >> Commandement « Prêts » (élévation du bassin, angles articulaires genoux/hanches, mise en tension des chaînes musculaires, centrage du poids)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Starting-blocks >> Coup de feu et dégagement (synchronisation bras-jambes, dégagement bas du pied arrière, évitement du piétinement)


3. Mécanique et paramètres de la foulée de sprint

Santé Physique >> Sciences du Sport >> Logique du sprint >> Technique de foulée >> Rapport Amplitude / Fréquence (optimisation selon la phase de course et le profil anthropométrique)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Technique de foulée >> Cycle avant vs Cycle arrière (montée du genou, talon-fesse haut, réduction du moment d'inertie de la jambe libre)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Technique de foulée >> Phase d'appui au sol (attaque médio-pied / avant-pied, griffé actif, minimisation du temps de freinage, rigidité de cheville)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Technique de foulée >> Placement du bassin et posture (rétroversion/neutralité pelvienne, alignement segmentaire, prévention de l'affaissement)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Technique de foulée >> Action du haut du corps (amplitude et axe du balancier des bras, verrouillage des épaules, relâchement de la mâchoire et du visage)


4. Spécificités par distance (Sprint plat)

Santé Physique >> Sciences du Sport >> Logique du sprint >> Épreuves >> Le 60m indoor (importance critique du départ, explosivité pure, absence de phase de décélération, influence du couloir)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Épreuves >> Le 100m (l'épreuve reine : équilibre entre accélération explosive, vitesse de pointe et relâchement final)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Épreuves >> Le 150m et distances atypiques (gestion de l'effort intermédiaire, transition virage-ligne droite)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Épreuves >> Le 200m (départ en virage, placement des blocs tangents à la corde, gestion de la force centrifuge, effet fronde en sortie de virage)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Épreuves >> Le 400m / Sprint long (stratégie d'allure/pacing, distribution énergétique sur les quatre 100m, gestion de l'acidose lactique dans la dernière ligne droite)


5. Sprint avec obstacles : Les Haies hautes et basses

Santé Physique >> Sciences du Sport >> Logique du sprint >> Courses de haies >> Spécificités du 60m haies indoor (départ en 7 ou 8 appuis jusqu'à la 1ère haie, explosivité et prise de risque maximale)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Courses de haies >> Spécificités du 100m haies (femmes) et 110m haies (hommes) (rythme inter-obstacles en 3 appuis, maintien de la vitesse horizontale)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Courses de haies >> Spécificités du 400m haies (sprint long avec obstacles, gestion de la fatigue et changement de jambe d'attaque, calcul des foulées entre haies : 13, 14, 15+ appuis)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Technique de franchissement >> Appel et attaque de la haie (distance d'impulsion, projection du genou de la jambe d'attaque, inclinaison du buste)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Technique de franchissement >> Esquive et reprise d'appui (passage de la jambe d'esquive à l'horizontale, action des bras équilibrateurs, reprise active au sol sans écrasement)


6. Sprint collectif : Les Relais

Santé Physique >> Sciences du Sport >> Logique du sprint >> Relais 4x100m >> Composition de l'équipe et ordre des relayeurs (profils : départeur/virage, ligne droite longue, virage rapide, finisseur)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Relais 4x100m >> Technique de passage du témoin (transmission à l'aveugle, technique montante vs descendante, alternance des mains droite/gauche/droite/gauche)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Relais 4x100m >> Étalonnage et zone de transmission (calcul des marques de départ du receveur, zone de 30m, synchronisation des vitesses, annonce sonore)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Relais 4x400m (et mixte) >> Stratégie et passage à vue (départ en couloirs puis rabattement, passage visuel dans la zone des 20m, placement tactique au sein du peloton)


7. Tactique, Facteurs environnementaux et Réglementation

Santé Physique >> Sciences du Sport >> Logique du sprint >> Tactique de course >> Gestion des tours de qualification (séries, demi-finales, finales : économie d'énergie en série, gestion de la récupération inter-courses)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Tactique de course >> Influence du couloir (couloirs centraux vs couloirs extérieurs/intérieurs, repères visuels sur les adversaires, rayon de courbure sur 200m/400m)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Facteurs environnementaux >> Influence du vent (vent favorable vs défavorable, limite d'homologation des records à +2,0 m/s, adaptation de l'amplitude)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Facteurs environnementaux >> Altitude, température et surface (effet de la densité de l'air en altitude sur la résistance aérodynamique, dureté des pistes synthétiques)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Réglementation World Athletics >> Règles de départ et faux départ (tolérance de 0,100s sur les starting-blocks, carton jaune/rouge, disqualification immédiate)
Santé Physique >> Sciences du Sport >> Logique du sprint >> Réglementation World Athletics >> Infractions en course (empiètement sur le couloir intérieur en virage, chute ou perte du témoin en relais, gêne d'un concurrent)



*/