const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const PROGRAMMES_FILE = path.join(ROOT_DIR, 'db/programmes.json');

const programmes = JSON.parse(fs.readFileSync(PROGRAMMES_FILE, 'utf-8'));

const ATELIER_PROGRAMMES = [
  {
    id: 'WORD-ATELIER',
    formationId: 'WORD',
    type: 'ATELIER_TUTORE_INDIVIDUALISE',
    titre: 'Rédiger et mettre en forme des documents professionnels avec Word (Tosa) - Atelier tutoré individualisé',
    duree: null,
    dureeNote: 'Planifié par demi-journée de 3h30 ou journée de 7h',
    tarifHoraire: 45,
    objectifs: [
      'Maîtriser l\'environnement Word et les commandes essentielles',
      'Créer et gérer des styles personnalisés',
      'Utiliser les différents outils d\'automatisation',
      'Gérer les objets graphiques et tableaux',
      'Préparer et réaliser un publipostage'
    ],
    themes: [
      {
        id: 'T01',
        titre: 'Prise en main et environnement',
        description: 'Lancement, interface, barre d\'accès rapide, ruban',
        activites: [
          'Lancement de Word et écran d\'accueil',
          'La fenêtre de Word (bandeau, onglets, groupes)',
          'Barre d\'outils d\'accès rapide et ruban',
          'Lanceur de boîte de dialogue',
          'Gestion des fichiers (créer, ouvrir, enregistrer, fermer)'
        ],
        competencesCibles: [
          'WORD-N1-ENV-C01', 'WORD-N1-ENV-C02', 'WORD-N1-ENV-C03', 'WORD-N1-ENV-C04'
        ]
      },
      {
        id: 'T02',
        titre: 'Saisie et mise en forme simple',
        description: 'Saisie, correction, sélection, édition',
        activites: [
          'Saisie de texte et correction automatique',
          'Sélection, coupe, copie, collage',
          'Style de caractères (police, taille, couleur, surlignage)',
          'Alignement, retraits, espacement',
          'Listes à puces et numérotées'
        ],
        competencesCibles: [
          'WORD-N1-SAISIE-C07', 'WORD-N1-SAISIE-C08', 'WORD-N1-SAISIE-C09', 'WORD-N1-SAISIE-C10', 'WORD-N1-SAISIE-C11'
        ]
      },
      {
        id: 'T03',
        titre: 'Mise en page',
        description: 'Marges, orientation, en-têtes et pieds de page',
        activites: [
          'Marges et orientation de page',
          'Aperçu avant impression',
          'Options de mise en page',
          'En-têtes et pieds de page',
          'Sauts de page et sections'
        ],
        competencesCibles: [
          'WORD-N1-MEP-C15', 'WORD-N1-MEP-C16', 'WORD-N1-MEP-C17', 'WORD-N1-MEP-C18', 'WORD-N1-MEP-C19'
        ]
      },
      {
        id: 'T04',
        titre: 'Tableaux et objets graphiques',
        description: 'Insertion et manipulation d\'objets',
        activites: [
          'Insérer un tableau et modifier lignes/colonnes',
          'Mise en forme du tableau',
          'Fusion et fractionnement des cellules',
          'Insérer des images',
          'Objets WordArt et SmartArt'
        ],
        competencesCibles: [
          'WORD-N1-OBJ-C20', 'WORD-N1-OBJ-C21', 'WORD-N1-OBJ-C22'
        ]
      },
      {
        id: 'T05',
        titre: 'Styles et documents longs',
        description: 'Styles, sections, page de garde',
        activites: [
          'Créer et appliquer des styles',
          'Styles de niveaux',
          'Créer une page de garde',
          'Sections et navigation',
          'Table des matières'
        ],
        competencesCibles: [
          'WORD-N2-SAISIE-C05', 'WORD-N2-SAISIE-C06', 'WORD-N2-MEP-C11', 'WORD-N2-MEP-C12',
          'WORD-N2-PUB-C21', 'WORD-N2-PUB-C22'
        ]
      },
      {
        id: 'T06',
        titre: 'Automatisation et publipostage',
        description: 'Automatisation et fusion',
        activites: [
          'Préparation du publipostage',
          'Créer des étiquettes',
          'Fusion avec source de données Excel',
          'Filtrage des enregistrements',
          'Publipostage sur enveloppes'
        ],
        competencesCibles: [
          'WORD-N3-PUB-C17', 'WORD-N3-PUB-C18', 'WORD-N3-PUB-C19', 'WORD-N3-PUB-C20', 'WORD-N3-PUB-C21'
        ]
      },
      {
        id: 'T07',
        titre: 'Outils avancés',
        description: 'Correction, insertion, personnalisation',
        activites: [
          'Correction automatique et orthographe',
          'Recherche et remplacement',
          'Insertion de tabulations',
          'Tableau Excel dans Word',
          'QuickParts et personnalisation'
        ],
        competencesCibles: [
          'WORD-N2-ENV-C01', 'WORD-N2-ENV-C02', 'WORD-N3-ENV-C01', 'WORD-N3-ENV-C02'
        ]
      }
    ]
  },
  {
    id: 'POWERPOINT-ATELIER',
    formationId: 'POWERPOINT',
    type: 'ATELIER_TUTORE_INDIVIDUALISE',
    titre: 'Développer des présentations visuelles et dynamiques avec PowerPoint (Tosa) - Atelier tutoré individualisé',
    duree: null,
    dureeNote: 'Planifié par demi-journée de 3h30 ou journée de 7h',
    tarifHoraire: 45,
    objectifs: [
      'Créer et produire des présentations professionnelles',
      'Maîtriser les outils de création de diaporamas',
      'Appliquer des animations et transitions',
      'Gérer les modèles et masques',
      'Exporter et diffuser les présentations'
    ],
    themes: [
      {
        id: 'T01',
        titre: 'Prise en main',
        description: 'Démarrage, fenêtre, création de présentation',
        activites: [
          'Démarrer et quitter PowerPoint',
          'Manipuler la fenêtre PowerPoint',
          'Créer une présentation',
          'Enregistrer une présentation',
          'Insérer et modifier des diapositives'
        ],
        competencesCibles: [
          'POWERPOINT-N1-ENV-C01', 'POWERPOINT-N1-ENV-C02', 'POWERPOINT-N1-ENV-C03', 'POWERPOINT-N1-ENV-C04'
        ]
      },
      {
        id: 'T02',
        titre: 'Création des diapositives',
        description: 'Manipulation des diapositives et du contenu',
        activites: [
          'Ajouter, insérer, supprimer une diapositive',
          'Mode trieur et déplacement',
          'Styles de présentation (Thèmes)',
          'Gestion du texte et formes géométriques',
          'Insertion d\'images, tableaux, graphiques, SmartArt'
        ],
        competencesCibles: [
          'POWERPOINT-N1-DIAP-C05', 'POWERPOINT-N1-DIAP-C06', 'POWERPOINT-N1-DIAP-C07', 'POWERPOINT-N1-DIAP-C08',
          'POWERPOINT-N1-DIAP-C09', 'POWERPOINT-N1-DIAP-C10', 'POWERPOINT-N1-DIAP-C11',
          'POWERPOINT-N1-CONT-C12', 'POWERPOINT-N1-CONT-C13', 'POWERPOINT-N1-CONT-C14', 'POWERPOINT-N1-CONT-C15'
        ]
      },
      {
        id: 'T03',
        titre: 'Animations et transitions',
        description: 'Effets visuels etanimations',
        activites: [
          'Ajouter et paramétrer des animations',
          'Effets d\'animation et de transition',
          'Minuter le diaporama',
          'Masquer une diapositive',
          'Gestion de la rapidité des animations'
        ],
        competencesCibles: [
          'POWERPOINT-N2-CONT-C11', 'POWERPOINT-N2-CONT-C12', 'POWERPOINT-N2-CONT-C14'
        ]
      },
      {
        id: 'T04',
        titre: 'Masque et modèles',
        description: 'Masque des diapositives et modèles',
        activites: [
          'Utiliser et configurer le masque des diapositives',
          'Créer des dispositions personnalisées',
          'Modifier un thème prédéfini',
          'Créer un modèle de présentation',
          'Créer des pages de commentaires'
        ],
        competencesCibles: [
          'POWERPOINT-N2-ENV-C01', 'POWERPOINT-N2-DIAP-C05', 'POWERPOINT-N2-DIAP-C06', 'POWERPOINT-N2-DIAP-C07'
        ]
      },
      {
        id: 'T05',
        titre: 'Diffusion et export',
        description: 'Impression et export des présentations',
        activites: [
          'Imprimer la présentation',
          'Exporter en PDF',
          'Enregistrer en vidéo',
          'Présenter en ligne (Teams/Zoom)',
          'Imprimer le plan et les pages de commentaire'
        ],
        competencesCibles: [
          'POWERPOINT-N1-DIFF-C16', 'POWERPOINT-N1-DIFF-C17', 'POWERPOINT-N1-DIFF-C18',
          'POWERPOINT-N2-DIFF-C17', 'POWERPOINT-N2-DIFF-C18', 'POWERPOINT-N2-DIFF-C19', 'POWERPOINT-N2-DIFF-C20'
        ]
      }
    ]
  },
  {
    id: 'OUTLOOK-ATELIER',
    formationId: 'OUTLOOK',
    type: 'ATELIER_TUTORE_INDIVIDUALISE',
    titre: 'Gérer les courriels et la planification avec Outlook (Tosa) - Atelier tutoré individualisé',
    duree: null,
    dureeNote: 'Planifié par demi-journée de 3h30 ou journée de 7h',
    tarifHoraire: 45,
    objectifs: [
      'Maîtriser l\'interface et la configuration Outlook',
      'Gérer efficacement les messages et la boîte de réception',
      'Organiser le calendrier et les réunions',
      'Créer et organiser des contacts',
      'Automatiser les tâches par des règles'
    ],
    themes: [
      {
        id: 'T01',
        titre: 'Environnement et configuration',
        description: 'Interface, personnalisation, comptes',
        activites: [
          'Découverte de l\'interface Outlook',
          'Personnalisation du ruban et de la barre de navigation',
          'Configuration des comptes messagerie',
          'Gestion des affichages',
          'Options et sécurité'
        ],
        competencesCibles: [
          'OUTLOOK-N1-ENV-C01', 'OUTLOOK-N1-ENV-C02', 'OUTLOOK-N1-ENV-C03',
          'OUTLOOK-N2-ENV-C01', 'OUTLOOK-N2-ENV-C02', 'OUTLOOK-N2-ENV-C03'
        ]
      },
      {
        id: 'T02',
        titre: 'Gestion des messages',
        description: 'Création, envoi, organisation des emails',
        activites: [
          'Consultation et création de messages',
          'Mise en forme des caractères',
          'Insertion de pièces jointes',
          'Réponse et transfert',
          'Signature et modèles'
        ],
        competencesCibles: [
          'OUTLOOK-N1-MESS-C05', 'OUTLOOK-N1-MESS-C06', 'OUTLOOK-N1-MESS-C07', 'OUTLOOK-N1-MESS-C08',
          'OUTLOOK-N1-MESS-C09', 'OUTLOOK-N1-MESS-C10',
          'OUTLOOK-N2-MESS-C05', 'OUTLOOK-N2-MESS-C08'
        ]
      },
      {
        id: 'T03',
        titre: 'Organisation de la messagerie',
        description: 'Règles, filtres, recherche',
        activites: [
          'Recherche de messages',
          'Regroupement, tri et filtre',
          'Création de règles',
          'Gestion des règles',
          'Archivage des messages'
        ],
        competencesCibles: [
          'OUTLOOK-N2-MESS-C06', 'OUTLOOK-N2-MESS-C07', 'OUTLOOK-N2-MESS-C08'
        ]
      },
      {
        id: 'T04',
        titre: 'Calendrier et planification',
        description: 'Rendez-vous, réunions, événements',
        activites: [
          'Navigation dans le calendrier',
          'Création de rendez-vous et événements',
          'Rendez-vous récurrents',
          'Planification de réunions',
          'Gestion des réponses aux invitations',
          'Partage de calendriers'
        ],
        competencesCibles: [
          'OUTLOOK-N1-CAL-C13', 'OUTLOOK-N1-CAL-C14', 'OUTLOOK-N1-CAL-C15',
          'OUTLOOK-N2-CAL-C13', 'OUTLOOK-N2-CAL-C14', 'OUTLOOK-N2-CAL-C15', 'OUTLOOK-N2-CAL-C16'
        ]
      },
      {
        id: 'T05',
        titre: 'Gestion des contacts',
        description: 'Contacts, groupes, partage',
        activites: [
          'Création de contacts',
          'Groupes de contacts',
          'Classement et tri des contacts',
          'Carte de visite électronique',
          'Import/export de contacts'
        ],
        competencesCibles: [
          'OUTLOOK-N1-CONT-C17', 'OUTLOOK-N1-CONT-C18', 'OUTLOOK-N1-CONT-C19',
          'OUTLOOK-N2-CONT-C19', 'OUTLOOK-N2-CONT-C20'
        ]
      }
    ]
  }
];

function updateOrAddProgramme(newProg) {
  const index = programmes.findIndex(p => p.id === newProg.id);
  if (index !== -1) {
    programmes[index] = newProg;
    console.log(`Updated: ${newProg.id}`);
  } else {
    programmes.push(newProg);
    console.log(`Added: ${newProg.id}`);
  }
}

console.log('Updating ATELIER programmes...\n');

for (const prog of ATELIER_PROGRAMMES) {
  updateOrAddProgramme(prog);
}

fs.writeFileSync(PROGRAMMES_FILE, JSON.stringify(programmes, null, 2));
console.log('\nProgrammes saved!');
