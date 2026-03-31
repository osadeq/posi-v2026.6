const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const OUTPUT_DIR = path.join(ROOT_DIR, 'db/questions');

const SOFTWARE = {
  WORD: {
    levels: {
      1: { id: 'n1', name: 'Initiation', difficulty: { min: 38, max: 46 }, discrimination: 1.2 },
      2: { id: 'n2', name: 'Intermédiaire', difficulty: { min: 48, max: 55 }, discrimination: 1.4 },
      3: { id: 'n3', name: 'Perfectionnement', difficulty: { min: 58, max: 65 }, discrimination: 1.6 }
    },
    domains: [
      {
        id: 'env',
        name: 'Environnement / Méthodes',
        competencies: [
          { code: 'WORD-N1-ENV-C01', name: 'Naviguer dans l\'environnement Word' },
          { code: 'WORD-N1-ENV-C02', name: 'Utiliser la barre d\'accès rapide' },
          { code: 'WORD-N1-ENV-C03', name: 'Gérer les fichiers (créer, ouvrir, enregistrer)' },
          { code: 'WORD-N1-ENV-C04', name: 'Les différents modes d\'affichage' },
          { code: 'WORD-N2-ENV-C01', name: 'Personnaliser le ruban' },
          { code: 'WORD-N2-ENV-C02', name: 'Utiliser les raccourcis clavier' },
          { code: 'WORD-N2-ENV-C03', name: 'Gérer les modèles de documents' },
          { code: 'WORD-N3-ENV-C01', name: 'Configurer les options Word avancées' },
          { code: 'WORD-N3-ENV-C02', name: 'Utiliser les macros simples' }
        ]
      },
      {
        id: 'saisie',
        name: 'Saisie et mise en forme',
        competencies: [
          { code: 'WORD-N1-SAISIE-C07', name: 'Saisir et modifier du texte' },
          { code: 'WORD-N1-SAISIE-C08', name: 'Sélectionner du texte' },
          { code: 'WORD-N1-SAISIE-C09', name: 'Couper, copier, coller' },
          { code: 'WORD-N1-SAISIE-C10', name: 'Rechercher et remplacer' },
          { code: 'WORD-N2-SAISIE-C05', name: 'Utiliser les styles de paragraphes' },
          { code: 'WORD-N2-SAISIE-C06', name: 'Créer des listes à puces et numérotées' },
          { code: 'WORD-N3-SAISIE-C05', name: 'Créer des styles personnalisés' },
          { code: 'WORD-N3-SAISIE-C06', name: 'Utiliser les champs dynamiques' }
        ]
      },
      {
        id: 'mep',
        name: 'Mise en page',
        competencies: [
          { code: 'WORD-N1-MEP-C15', name: 'Paramétrer les marges' },
          { code: 'WORD-N1-MEP-C16', name: 'Orientation des pages' },
          { code: 'WORD-N1-MEP-C17', name: 'Insérer des sauts de page' },
          { code: 'WORD-N2-MEP-C11', name: 'Créer des colonnes' },
          { code: 'WORD-N2-MEP-C12', name: 'Gérer les sections' },
          { code: 'WORD-N3-MEP-C09', name: 'Créer des en-têtes et pieds de page complexes' },
          { code: 'WORD-N3-MEP-C10', name: 'Insérer des notes de bas de page' }
        ]
      },
      {
        id: 'obj',
        name: 'Objets',
        competencies: [
          { code: 'WORD-N1-OBJ-C20', name: 'Insérer un tableau' },
          { code: 'WORD-N1-OBJ-C21', name: 'Insérer une image' },
          { code: 'WORD-N1-OBJ-C22', name: 'Insérer des formes' },
          { code: 'WORD-N2-OBJ-C16', name: 'Mettre en forme un tableau' },
          { code: 'WORD-N2-OBJ-C17', name: 'Habillage du texte autour des objets' },
          { code: 'WORD-N3-OBJ-C13', name: 'Insérer des équations mathématiques' },
          { code: 'WORD-N3-OBJ-C14', name: 'Créer un sommaire automatique' }
        ]
      },
      {
        id: 'pub',
        name: 'Publication',
        competencies: [
          { code: 'WORD-N2-PUB-C21', name: 'Créer une table des matières' },
          { code: 'WORD-N2-PUB-C22', name: 'Générer un index' },
          { code: 'WORD-N3-PUB-C17', name: 'Effectuer un publipostage' },
          { code: 'WORD-N3-PUB-C18', name: 'Créer des étiquettes' },
          { code: 'WORD-N3-PUB-C19', name: 'Créer une bibliographie' }
        ]
      }
    ]
  },
  POWERPOINT: {
    levels: {
      1: { id: 'n1', name: 'Débutant', difficulty: { min: 38, max: 46 }, discrimination: 1.2 },
      2: { id: 'n2', name: 'Avancé', difficulty: { min: 52, max: 62 }, discrimination: 1.5 }
    },
    domains: [
      {
        id: 'env',
        name: 'Environnement',
        competencies: [
          { code: 'POWERPOINT-N1-ENV-C01', name: 'Ouvrir PowerPoint et créer une présentation' },
          { code: 'POWERPOINT-N1-ENV-C02', name: 'Enregistrer une présentation' },
          { code: 'POWERPOINT-N1-ENV-C03', name: 'Identifier les différentes vues' },
          { code: 'POWERPOINT-N1-ENV-C04', name: 'Naviguer entre les diapositives' },
          { code: 'POWERPOINT-N2-ENV-C01', name: 'Personnaliser le ruban' },
          { code: 'POWERPOINT-N2-ENV-C02', name: 'Créer et modifier des thèmes' }
        ]
      },
      {
        id: 'diap',
        name: 'Diapositives',
        competencies: [
          { code: 'POWERPOINT-N1-DIAP-C05', name: 'Ajouter une nouvelle diapositive' },
          { code: 'POWERPOINT-N1-DIAP-C06', name: 'Changer la mise en page' },
          { code: 'POWERPOINT-N1-DIAP-C07', name: 'Saisir du texte dans les zones de contenu' },
          { code: 'POWERPOINT-N1-DIAP-C08', name: 'Modifier la police et la taille' },
          { code: 'POWERPOINT-N1-DIAP-C09', name: 'Appliquer un thème' },
          { code: 'POWERPOINT-N1-DIAP-C10', name: 'Modifier les couleurs d\'arrière-plan' },
          { code: 'POWERPOINT-N1-DIAP-C11', name: 'Dupliquer et supprimer des diapositives' },
          { code: 'POWERPOINT-N2-DIAP-C05', name: 'Utiliser le masque des diapositives' },
          { code: 'POWERPOINT-N2-DIAP-C06', name: 'Créer des sections' }
        ]
      },
      {
        id: 'cont',
        name: 'Contenu multimédia',
        competencies: [
          { code: 'POWERPOINT-N1-CONT-C12', name: 'Insérer une image' },
          { code: 'POWERPOINT-N1-CONT-C13', name: 'Insérer des formes' },
          { code: 'POWERPOINT-N1-CONT-C14', name: 'Créer un SmartArt' },
          { code: 'POWERPOINT-N1-CONT-C15', name: 'Insérer un graphique' },
          { code: 'POWERPOINT-N2-CONT-C10', name: 'Retoucher des images' },
          { code: 'POWERPOINT-N2-CONT-C11', name: 'Ajouter des animations' },
          { code: 'POWERPOINT-N2-CONT-C12', name: 'Appliquer des transitions' },
          { code: 'POWERPOINT-N2-CONT-C13', name: 'Insérer une vidéo' }
        ]
      },
      {
        id: 'diff',
        name: 'Diffusion',
        competencies: [
          { code: 'POWERPOINT-N1-DIFF-C16', name: 'Lancer un diaporama' },
          { code: 'POWERPOINT-N1-DIFF-C17', name: 'Naviguer pendant la présentation' },
          { code: 'POWERPOINT-N1-DIFF-C18', name: 'Imprimer des handouts' },
          { code: 'POWERPOINT-N2-DIFF-C17', name: 'Exporter en PDF' },
          { code: 'POWERPOINT-N2-DIFF-C18', name: 'Enregistrer une vidéo' },
          { code: 'POWERPOINT-N2-DIFF-C19', name: 'Présenter à distance via Teams/Zoom' }
        ]
      }
    ]
  },
  OUTLOOK: {
    levels: {
      1: { id: 'n1', name: 'Débutant', difficulty: { min: 38, max: 46 }, discrimination: 1.2 },
      2: { id: 'n2', name: 'Avancé', difficulty: { min: 52, max: 62 }, discrimination: 1.5 }
    },
    domains: [
      {
        id: 'env',
        name: 'Environnement',
        competencies: [
          { code: 'OUTLOOK-N1-ENV-C01', name: 'Ouvrir Outlook et identifier l\'interface' },
          { code: 'OUTLOOK-N1-ENV-C02', name: 'Naviguer entre les modules' },
          { code: 'OUTLOOK-N1-ENV-C03', name: 'Configurer les options d\'affichage' },
          { code: 'OUTLOOK-N2-ENV-C01', name: 'Personnaliser le ruban' },
          { code: 'OUTLOOK-N2-ENV-C02', name: 'Créer des signatures' },
          { code: 'OUTLOOK-N2-ENV-C03', name: 'Configurer les options de messagerie' }
        ]
      },
      {
        id: 'mess',
        name: 'Messages',
        competencies: [
          { code: 'OUTLOOK-N1-MESS-C05', name: 'Rédiger et envoyer un message' },
          { code: 'OUTLOOK-N1-MESS-C06', name: 'Ajouter un destinataire (À, Cc)' },
          { code: 'OUTLOOK-N1-MESS-C07', name: 'Ajouter un objet au message' },
          { code: 'OUTLOOK-N1-MESS-C08', name: 'Répondre et transférer' },
          { code: 'OUTLOOK-N1-MESS-C09', name: 'Joindre un fichier' },
          { code: 'OUTLOOK-N1-MESS-C10', name: 'Ouvrir une pièce jointe' },
          { code: 'OUTLOOK-N2-MESS-C05', name: 'Utiliser les champs Cci' },
          { code: 'OUTLOOK-N2-MESS-C06', name: 'Créer des règles de message' },
          { code: 'OUTLOOK-N2-MESS-C07', name: 'Organiser avec des catégories' },
          { code: 'OUTLOOK-N2-MESS-C08', name: 'Créer des dossiers personnels' }
        ]
      },
      {
        id: 'cal',
        name: 'Calendrier',
        competencies: [
          { code: 'OUTLOOK-N1-CAL-C13', name: 'Créer un rendez-vous' },
          { code: 'OUTLOOK-N1-CAL-C14', name: 'Modifier un rendez-vous' },
          { code: 'OUTLOOK-N1-CAL-C15', name: 'Naviguer dans le calendrier' },
          { code: 'OUTLOOK-N2-CAL-C13', name: 'Créer une réunion' },
          { code: 'OUTLOOK-N2-CAL-C14', name: 'Gérer les réponses aux invitations' },
          { code: 'OUTLOOK-N2-CAL-C15', name: 'Planifier une salle de réunion' },
          { code: 'OUTLOOK-N2-CAL-C16', name: 'Créer des rendez-vous récurrents' }
        ]
      },
      {
        id: 'cont',
        name: 'Contacts',
        competencies: [
          { code: 'OUTLOOK-N1-CONT-C17', name: 'Créer un contact' },
          { code: 'OUTLOOK-N1-CONT-C18', name: 'Rechercher un contact' },
          { code: 'OUTLOOK-N1-CONT-C19', name: 'Utiliser un contact comme destinataire' },
          { code: 'OUTLOOK-N2-CONT-C19', name: 'Créer un groupe de contacts' },
          { code: 'OUTLOOK-N2-CONT-C20', name: 'Importer et exporter des contacts' }
        ]
      }
    ]
  }
};

const QUESTION_TEMPLATES = {
  WORD: {
    'N1-ENV': [
      { q: 'Quelle est l\'extension par défaut d\'un document Word ?', a: '.DOCX', w: ['.TXT', '.RTF', '.DOC'] },
      { q: 'Quel onglet contient les options d\'enregistrement ?', a: 'Fichier', w: ['Accueil', 'Insertion', 'Affichage'] },
      { q: 'Comment ouvrir un document existant ?', a: 'Fichier > Ouvrir', w: ['Fichier > Nouveau', 'Fichier > Enregistrer', 'Fichier > Imprimer'] },
      { q: 'Quel mode d\'affichage montre le document en continu ?', a: 'Mode lecture', w: ['Mode Page', 'Mode Web', 'Mode Plan'] },
      { q: 'À quoi sert la barre d\'accès rapide ?', a: 'Accéder rapidement aux commandes fréquentes', w: ['Afficher les images', 'Créer des tableaux', 'Corriger l\'orthographe'] }
    ],
    'N1-SAISIE': [
      { q: 'Quel raccourci permet de sélectionner tout le texte ?', a: 'Ctrl+A', w: ['Ctrl+T', 'Ctrl+S', 'Ctrl+X'] },
      { q: 'Comment rechercher un mot dans le document ?', a: 'Ctrl+F', w: ['Ctrl+R', 'Ctrl+P', 'Ctrl+G'] },
      { q: 'Quelle commande permet de remplacer un mot ?', a: 'Remplacer', w: ['Rechercher', 'Aller à', 'Sélectionner'] },
      { q: 'Quel outil permet de copier-coller ?', a: 'Le presse-papiers', w: ['Le correcteur', 'Le dictionnaire', 'Le navigateur'] }
    ],
    'N1-MEP': [
      { q: 'Comment modifier les marges d\'un document ?', a: 'Disposition > Marges', w: ['Insertion > Marges', 'Affichage > Marges', 'Fichier > Marges'] },
      { q: 'Quelle orientation pour un document paysage ?', a: 'Orientation Paysage', w: ['Orientation Portrait', 'Orientation Automatique', 'Orientation Libre'] },
      { q: 'Comment insérer un saut de page manuel ?', a: 'Insertion > Saut de page', w: ['Fichier > Saut', 'Affichage > Saut', 'Accueil > Saut'] }
    ],
    'N1-OBJ': [
      { q: 'Comment insérer un tableau rapidement ?', a: 'Insertion > Tableau', w: ['Tableau > Insérer', 'Fichier > Tableau', 'Outils > Tableau'] },
      { q: 'Quel format d\'image est recommandé ?', a: 'PNG ou JPEG', w: ['BMP ou TIFF', 'PSD ou AI', 'ZIP ou RAR'] },
      { q: 'Pour insérer une image depuis un fichier ?', a: 'Insertion > Images', w: ['Fichier > Importer', 'Accueil > Image', 'Affichage > Photo'] }
    ],
    'N2-ENV': [
      { q: 'Comment personnaliser le ruban ?', a: 'Fichier > Options > Personnaliser le ruban', w: ['Accueil > Personnaliser', 'Affichage > Ruban', 'Outils > Ruban'] },
      { q: 'Quel raccourci pour enregistrer sous ?', a: 'F12', w: ['Ctrl+S', 'Ctrl+Shift+S', 'F10'] },
      { q: 'Comment créer un modèle ?', a: 'Fichier > Enregistrer > Modèle Word', w: ['Fichier > Nouveau > Modèle', 'Fichier > Modèles', 'Fichier > Créer'] }
    ],
    'N2-SAISIE': [
      { q: 'Qu\'est-ce qu\'un style Word ?', a: 'Un ensemble de formatages prédéfinis', w: ['Un type de police', 'Une mise en page', 'Un modèle de document'] },
      { q: 'Comment appliquer un style rapidement ?', a: 'Cliquer sur le style dans le panneau', w: ['Menu Format > Style', 'Clic droit > Style', 'Ctrl+Shift+S'] },
      { q: 'Pour créer des listes à puces ?', a: 'Accueil > Puces', w: ['Insertion > Puces', 'Fichier > Listes', 'Outils > Listes'] }
    ],
    'N2-MEP': [
      { q: 'Comment créer des colonnes ?', a: 'Disposition > Colonnes', w: ['Insertion > Colonnes', 'Affichage > Colonnes', 'Fichier > Colonnes'] },
      { q: 'À quoi sert une section ?', a: 'Définir des mises en page différentes', w: ['Créer des pages', 'Numéros de page', 'En-têtes différents'] },
      { q: 'Comment insérer un en-tête ?', a: 'Insertion > En-tête', w: ['Fichier > En-tête', 'Accueil > En-tête', 'Affichage > En-tête'] }
    ],
    'N2-OBJ': [
      { q: 'Comment modifier les bordures d\'un tableau ?', a: 'Outils de tableau > Conception > Bordures', w: ['Tableau > Bordures', 'Format > Bordures', 'Insertion > Bordures'] },
      { q: 'Quel type d\'habillage pour entourer un objet de texte ?', a: 'Carré ou serré', w: ['Devant ou derrière', 'Au travers', 'Fermé'] }
    ],
    'N2-PUB': [
      { q: 'Comment générer une table des matières automatique ?', a: 'Références > Table des matières', w: ['Insertion > Sommaire', 'Fichier > Sommaire', 'Affichage > Index'] },
      { q: 'Où trouver l\'option d\'index ?', a: 'Références > Insérer un index', w: ['Insertion > Index', 'Fichier > Index', 'Affichage > Index'] }
    ],
    'N3-ENV': [
      { q: 'Comment accéder aux options avancées ?', a: 'Fichier > Options', w: ['Outils > Options', 'Affichage > Options', 'Accueil > Options'] },
      { q: 'Pour créer une macro simple ?', a: 'Affichage > Macros > Enregistrer une macro', w: ['Outils > Macro', 'Insertion > Macro', 'Fichier > Macro'] }
    ],
    'N3-SAISIE': [
      { q: 'Comment créer un style personnalisé ?', a: 'Cliquez sur le style > Modifier > Nouveau style', w: ['Fichier > Nouveau style', 'Outils > Style', 'Insertion > Style'] },
      { q: 'Qu\'est-ce qu\'un champ dynamique ?', a: 'Un élément qui se met à jour automatiquement', w: ['Une formule', 'Une image', 'Un lien hypertexte'] }
    ],
    'N3-MEP': [
      { q: 'Comment créer des en-têtes différents par section ?', a: 'Lier à la section précédente', w: ['Créer un nouvel en-tête', 'Dupliquer l\'en-tête', 'Copier l\'en-tête'] },
      { q: 'Comment insérer une note de bas de page ?', a: 'Références > Insérer une note de bas de page', w: ['Insertion > Note', 'Fichier > Note', 'Outils > Note'] }
    ],
    'N3-OBJ': [
      { q: 'Comment insérer une équation ?', a: 'Insertion > Équation', w: ['Outils > Équation', 'Fichier > Équation', 'Format > Équation'] },
      { q: 'Pour générer un sommaire automatique ?', a: 'Références > Table des matières', w: ['Insertion > Sommaire', 'Fichier > Sommaire', 'Outils > Sommaire'] }
    ],
    'N3-PUB': [
      { q: 'Qu\'est-ce que le publipostage ?', a: 'Envoyer un document personnalisé à plusieurs destinataires', w: ['Envoyer un email', 'Créer une lettre', 'Imprimer en masse'] },
      { q: 'Comment créer des étiquettes ?', a: '邮件 > Étiquettes', w: ['Fichier > Étiquettes', 'Insertion > Étiquettes', 'Outils > Étiquettes'] },
      { q: 'Où insérer une bibliographie ?', a: 'Références > Bibliographie', w: ['Insertion > Biblio', 'Fichier > Biblio', 'Outils > Biblio'] }
    ]
  },
  POWERPOINT: {
    'N1-ENV': [
      { q: 'Quelle est l\'extension par défaut d\'une présentation PowerPoint ?', a: '.PPTX', w: ['.PPT', '.PPS', '.PPA'] },
      { q: 'Comment créer une nouvelle présentation vierge ?', a: 'Fichier > Nouveau > Présentation vierge', w: ['Accueil > Nouveau', 'Insertion > Nouveau', 'Fichier > Ouvrir'] },
      { q: 'Quel onglet pour enregistrer ?', a: 'Fichier', w: ['Accueil', 'Insertion', 'Affichage'] },
      { q: 'Quelle vue montre toutes les diapositives en miniatures ?', a: 'Mode Trieur', w: ['Mode Normal', 'Mode Lecture', 'Mode Plan'] }
    ],
    'N1-DIAP': [
      { q: 'Comment ajouter une nouvelle diapositive ?', a: 'Accueil > Nouvelle diapositive', w: ['Insertion > Diapositive', 'Fichier > Ajouter', 'Affichage > Diapositive'] },
      { q: 'Où changer la mise en page d\'une diapositive ?', a: 'Accueil > Disposition', w: ['Insertion > Disposition', 'Fichier > Disposition', 'Affichage > Disposition'] },
      { q: 'Comment appliquer un thème ?', a: 'Conception > Thèmes', w: ['Accueil > Thèmes', 'Insertion > Thèmes', 'Fichier > Thèmes'] },
      { q: 'Comment modifier l\'arrière-plan d\'une diapositive ?', a: 'Conception > Style d\'arrière-plan', w: ['Accueil > Arrière-plan', 'Insertion > Fond', 'Affichage > Fond'] },
      { q: 'Comment dupliquer une diapositive ?', a: 'Clic droit > Dupliquer', w: ['Ctrl+D', 'Ctrl+C', 'Édition > Dupliquer'] }
    ],
    'N1-CONT': [
      { q: 'Comment insérer une image ?', a: 'Insertion > Images', w: ['Accueil > Image', 'Fichier > Importer', 'Outils > Image'] },
      { q: 'Quel outil pour créer un organigramme ?', a: 'Insertion > SmartArt', w: ['Accueil > SmartArt', 'Fichier > SmartArt', 'Outils > SmartArt'] },
      { q: 'Comment insérer un graphique ?', a: 'Insertion > Graphique', w: ['Accueil > Graphique', 'Fichier > Graphique', 'Outils > Graphique'] },
      { q: 'Où trouver les formes géométriques ?', a: 'Insertion > Formes', w: ['Accueil > Formes', 'Fichier > Formes', 'Outils > Formes'] }
    ],
    'N1-DIFF': [
      { q: 'Comment lancer un diaporama ?', a: 'Diaporama > À partir du début', w: ['Affichage > Diaporama', 'Fichier > Lancer', 'Accueil > Débuter'] },
      { q: 'Quelle touche pour avancer une diapositive ?', a: 'Espace ou Entrée', w: ['Échap', 'Ctrl+E'] },
      { q: 'Comment arrêter le diaporama ?', a: 'Échap', w: ['Espace', 'Entrée'] },
      { q: 'Comment imprimer les diapositives ?', a: 'Fichier > Imprimer', w: ['Édition > Imprimer', 'Outils > Imprimer', 'Affichage > Imprimer'] }
    ],
    'N2-ENV': [
      { q: 'Comment créer un thème personnalisé ?', a: 'Conception > Couleurs > Personnaliser', w: ['Fichier > Thème', 'Outils > Thème', 'Accueil > Thème'] },
      { q: 'Comment sauvegarder un thème ?', a: 'Conception > Enregistrer le thème actuel', w: ['Fichier > Enregistrer', 'Outils > Sauvegarder', 'Édition > Sauver'] }
    ],
    'N2-DIAP': [
      { q: 'À quoi sert le masque des diapositives ?', a: 'Définir le modèle pour toutes les diapositives', w: ['Créer des animations', 'Insérer des images', 'Modifier le texte'] },
      { q: 'Comment accéder au masque ?', a: 'Affichage > Masque des diapositives', w: ['Accueil > Masque', 'Insertion > Masque', 'Fichier > Masque'] },
      { q: 'Pourquoi utiliser les sections ?', a: 'Organiser les diapositives en groupes', w: ['Créer des animations', 'Ajouter des transitions', 'Exporter le fichier'] }
    ],
    'N2-CONT': [
      { q: 'Comment retoucher une image ?', a: 'Format d\'image > Corrections', w: ['Édition > Photo', 'Outils > Retouche', 'Affichage > Filtre'] },
      { q: 'Où ajouter une animation ?', a: 'Animations > Animations', w: ['Accueil > Animation', 'Insertion > Effet', 'Fichier > Animation'] },
      { q: 'Comment appliquer une transition ?', a: 'Transitions > Transitions', w: ['Accueil > Transition', 'Insertion > Transition', 'Affichage > Transition'] },
      { q: 'Comment insérer une vidéo depuis YouTube ?', a: 'Insertion > Vidéo > Vidéo en ligne', w: ['Fichier > Vidéo', 'Outils > Import', 'Accueil > Média'] }
    ],
    'N2-DIFF': [
      { q: 'Comment exporter en PDF ?', a: 'Fichier > Enregistrer sous > PDF', w: ['Édition > PDF', 'Outils > Exporter', 'Imprimer > PDF'] },
      { q: 'Comment enregistrer une vidéo ?', a: 'Fichier > Enregistrer > Vidéo MPEG-4', w: ['Édition > Vidéo', 'Outils > Convertir', 'Diaporama > Vidéo'] },
      { q: 'Comment presenter à distance ?', a: 'Diaporama > Présenter en ligne', w: ['Fichier > Partager', 'Outils > Teams', 'Édition > Diffuser'] }
    ]
  },
  OUTLOOK: {
    'N1-ENV': [
      { q: 'Quel est le rôle principal d\'Outlook ?', a: 'Gérer les emails, calendrier et contacts', w: ['Créer des documents', 'Faire des présentations', 'Gérer des fichiers'] },
      { q: 'Où se trouve la barre de navigation ?', a: 'En bas à gauche (Courrier, Calendrier, Contacts)', w: ['En haut', 'À droite', 'Au centre'] },
      { q: 'Comment ouvrir Outlook ?', a: 'Double-cliquer sur l\'icône Outlook', w: ['Clic droit > Ouvrir', 'Ctrl+O', 'Fichier > Lancer'] }
    ],
    'N1-MESS': [
      { q: 'Comment rédiger un nouvel email ?', a: 'Nouveau > Nouveau message', w: ['Ctrl+M', 'Fichier > Nouveau', 'Édition >Nouveau'] },
      { q: 'Que signifie Cc ?', a: 'Copie carbone (visible par tous)', w: ['Copie cachée', 'Courrier copie', 'Confidential'] },
      { q: 'Que signifie Cci ?', a: 'Copie carbone invisible (non visible par les autres)', w: ['Copie certifié', 'Courrier confidentiel', 'Copie caché'] },
      { q: 'Comment répondre à un email ?', a: 'Répondre ou Répondre à tous', w: ['Transférer', 'Nouveau', 'Répondre à'] },
      { q: 'Comment joindre un fichier ?', a: 'Joindre un fichier (clip)', w: ['Insérer > Fichier', 'Édition > Joindre', 'Fichier > Attacher'] },
      { q: 'Où sont les emails envoyés ?', a: 'Éléments envoyés', w: ['Boîte de réception', 'Éléments supprimés', 'Brouillons'] }
    ],
    'N1-CAL': [
      { q: 'Comment créer un rendez-vous ?', a: 'Nouveau > Rendez-vous', w: ['Ctrl+N', 'Fichier > Nouveau', 'Édition > Ajouter'] },
      { q: 'Quelle vue pour voir la semaine ?', a: 'Vue Semaine', w: ['Vue Jour', 'Vue Mois', 'Vue Année'] },
      { q: 'Comment modifier un rendez-vous ?', a: 'Double-clic sur le rendez-vous', w: ['Clic droit > Modifier', 'Édition > Changer', 'Fichier > Éditer'] }
    ],
    'N1-CONT': [
      { q: 'Comment créer un contact ?', a: 'Nouveau > Contact', w: ['Ctrl+Maj+C', 'Fichier > Nouveau', 'Édition > Nouveau'] },
      { q: 'Où stocker les contacts ?', a: 'Contacts', w: ['Courrier', 'Calendrier', 'Tâches'] },
      { q: 'Comment rechercher un contact ?', a: 'Utiliser la zone de recherche', w: ['Aller à > Contact', 'Édition > Trouver', 'Fichier > Rechercher'] }
    ],
    'N2-ENV': [
      { q: 'Comment créer une signature ?', a: 'Options > Courrier > Signature', w: ['Fichier > Signature', 'Édition > Signature', 'Outils > Signature'] },
      { q: 'Comment configurer une réponse automatique ?', a: 'Options > Courrier > Réponses automatiques', w: ['Fichier > Absent', 'Édition > Auto', 'Outils > Réponse'] }
    ],
    'N2-MESS': [
      { q: 'À quoi servent les règles ?', a: 'Organiser automatiquement les emails', w: ['Supprimer les spams', 'Créer des dossiers', 'Envoyer des auto'] },
      { q: 'Comment créer une règle ?', a: 'Options > Courrier > Règles', w: ['Fichier > Règles', 'Édition > Filtre', 'Outils > Filtre'] },
      { q: 'Comment utiliser les catégories ?', a: 'Clic droit > Catégoriser', w: ['Édition > Catégorie', 'Fichier > Catégoriser', 'Outils > Étiquette'] },
      { q: 'Qu\'est-ce que l\'archivage ?', a: 'Déplacer les anciens emails vers un dossier', w: ['Supprimer définitivement', 'Compresser la boîte', 'Créer un backup'] }
    ],
    'N2-CAL': [
      { q: 'Comment créer une réunion avec participants ?', a: 'Nouvelle réunion', w: ['Nouveau rendez-vous', 'Nouvelle tâche', 'Nouvel événement'] },
      { q: 'Comment planifier une salle ?', a: 'Options de la réunion > Salle', w: ['Insertion > Salle', 'Édition > Réserver', 'Fichier > Salle'] },
      { q: 'Comment créer un événement récurrent ?', a: 'Onglet Récurrence', w: ['Menu Répéter', 'Édition > Boucle', 'Options > Auto'] },
      { q: 'Comment partager son calendrier ?', a: 'Partager > Envoyer le calendrier', w: ['Fichier > Exporter', 'Édition > Copier', 'Outils > Partager'] }
    ],
    'N2-CONT': [
      { q: 'Comment créer un groupe de contacts ?', a: 'Nouveau > Groupe de contacts', w: ['Nouveau > Liste', 'Fichier > Groupe', 'Édition > Créer'] },
      { q: 'Comment importer des contacts ?', a: 'Fichier > Ouvrir et exporter > Importer/Exporter', w: ['Édition > Importer', 'Outils > Import', 'Contacts > Ajouter'] }
    ]
  }
};

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function generateQuestions() {
  const questions = { WORD: {}, POWERPOINT: {}, OUTLOOK: {} };
  
  for (const [software, config] of Object.entries(SOFTWARE)) {
    const softwareDir = path.join(OUTPUT_DIR, software);
    if (!fs.existsSync(softwareDir)) {
      fs.mkdirSync(softwareDir, { recursive: true });
    }
    
    for (const [levelKey, levelConfig] of Object.entries(config.levels)) {
      const levelId = levelKey;
      const templatesKey = `N${levelKey}`;
      const templates = QUESTION_TEMPLATES[software][templatesKey] || [];
      
      let questionNum = 1;
      
      for (const domain of config.domains) {
        const domainCompetencies = domain.competencies.filter(c => {
          const compLevel = c.code.match(/-N(\d)-/)[1];
          return parseInt(compLevel) === parseInt(levelKey);
        });
        
        for (const comp of domainCompetencies) {
          const existingTemplates = templates.filter(t => 
            t.q.includes(comp.name.split(' ')[0].toLowerCase()) || 
            Object.values(t.w).some(w => w.toLowerCase().includes(comp.name.split(' ')[0].toLowerCase()))
          );
          
          if (existingTemplates.length > 0) {
            for (const template of existingTemplates.slice(0, 2)) {
              const answers = shuffle([template.a, ...template.w.slice(0, 3)]);
              const answerKeys = ['A', 'B', 'C', 'D'];
              const reponses = {};
              let reponseCorrecte = '';
              
              answers.forEach((ans, idx) => {
                const key = answerKeys[idx];
                reponses[key] = `<p>${ans}</p>`;
                if (ans === template.a) reponseCorrecte = key;
              });
              
              const question = {
                question: `<p>${template.q}</p>`,
                reponses,
                reponseCorrecte,
                feedbackPedagogique: `Votre réponse est correcte. ${comp.name} est une compétence importante à maîtriser.`,
                competencesCibles: [comp.code],
                difficulty: random(levelConfig.difficulty.min, levelConfig.difficulty.max),
                discrimination: levelConfig.discrimination,
                guessing: 0.25
              };
              
              const filename = `${software}-N${levelId}-BQ-${String(questionNum).padStart(2, '0')}.json`;
              const filepath = path.join(softwareDir, filename);
              fs.writeFileSync(filepath, JSON.stringify(question, null, 2));
              
              questions[software][levelId] = questions[software][levelId] || [];
              questions[software][levelId].push(filename);
              questionNum++;
            }
          } else {
            const genericQuestions = [
              { q: `Quelle est la bonne méthode pour ${comp.name.toLowerCase()} ?`, a: 'Via le menu approprié', w: ['Via le clavier', 'Via la souris uniquement', 'Ce n\'est pas possible'] },
              { q: `Pour ${comp.name.toLowerCase()}, quel raccourci est utile ?`, a: 'Celui qui correspond à l\'action', w: ['Ctrl+C', 'Ctrl+V', 'Aucun'] },
              { q: `Où trouver l\'option pour ${comp.name.toLowerCase()} ?`, a: 'Dans le menu concerné', w: ['Dans les préférences', 'Dans la barre d\'outils', 'N\'existe pas'] }
            ];
            
            const template = genericQuestions[random(0, genericQuestions.length - 1)];
            const answers = shuffle([template.a, ...template.w.slice(0, 3)]);
            const answerKeys = ['A', 'B', 'C', 'D'];
            const reponses = {};
            let reponseCorrecte = '';
            
            answers.forEach((ans, idx) => {
              const key = answerKeys[idx];
              reponses[key] = `<p>${ans}</p>`;
              if (ans === template.a) reponseCorrecte = key;
            });
            
            const question = {
              question: `<p>${template.q}</p>`,
              reponses,
              reponseCorrecte,
              feedbackPedagogique: `Votre réponse est correcte. ${comp.name} est une compétence importante à maîtriser.`,
              competencesCibles: [comp.code],
              difficulty: random(levelConfig.difficulty.min, levelConfig.difficulty.max),
              discrimination: levelConfig.discrimination,
              guessing: 0.25
            };
            
            const filename = `${software}-${levelId}-BQ-${String(questionNum).padStart(2, '0')}.json`;
            const filepath = path.join(softwareDir, filename);
            fs.writeFileSync(filepath, JSON.stringify(question, null, 2));
            
            questions[software][levelId] = questions[software][levelId] || [];
            questions[software][levelId].push(filename);
            questionNum++;
          }
        }
      }
    }
  }
  
  console.log('\n=== Questions générées ===');
  for (const [software, levels] of Object.entries(questions)) {
    console.log(`\n${software}:`);
    for (const [level, files] of Object.entries(levels)) {
      console.log(`  N${level}: ${files.length} questions`);
    }
  }
  
  return questions;
}

generateQuestions();
