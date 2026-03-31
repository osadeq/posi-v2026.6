const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const DATABASE_FILE = path.join(ROOT_DIR, 'db/database.json');
const QUESTIONS_DIR = path.join(ROOT_DIR, 'db/questions');

const SOFTWARE = {
  WORD: {
    id: 'word',
    name: 'Word',
    levels: {
      1: { id: 'n1', nom: 'Initiation' },
      2: { id: 'n2', nom: 'Intermédiaire' },
      3: { id: 'n3', nom: 'Perfectionnement' }
    },
    competencies: [
      { code: 'WORD-N1-ENV-C01', domain: 'env', nom: 'Naviguer dans l\'environnement Word' },
      { code: 'WORD-N1-ENV-C02', domain: 'env', nom: 'Utiliser la barre d\'accès rapide' },
      { code: 'WORD-N1-ENV-C03', domain: 'env', nom: 'Gérer les fichiers' },
      { code: 'WORD-N1-ENV-C04', domain: 'env', nom: 'Les différents modes d\'affichage' },
      { code: 'WORD-N1-SAISIE-C07', domain: 'saisie', nom: 'Saisir et modifier du texte' },
      { code: 'WORD-N1-SAISIE-C08', domain: 'saisie', nom: 'Sélectionner du texte' },
      { code: 'WORD-N1-SAISIE-C09', domain: 'saisie', nom: 'Couper, copier, coller' },
      { code: 'WORD-N1-MEP-C15', domain: 'mep', nom: 'Paramétrer les marges' },
      { code: 'WORD-N1-MEP-C16', domain: 'mep', nom: 'Orientation des pages' },
      { code: 'WORD-N1-OBJ-C20', domain: 'obj', nom: 'Insérer un tableau' },
      { code: 'WORD-N2-ENV-C01', domain: 'env', nom: 'Personnaliser le ruban' },
      { code: 'WORD-N2-ENV-C02', domain: 'env', nom: 'Utiliser les raccourcis clavier' },
      { code: 'WORD-N2-SAISIE-C05', domain: 'saisie', nom: 'Utiliser les styles' },
      { code: 'WORD-N2-MEP-C11', domain: 'mep', nom: 'Créer des colonnes' },
      { code: 'WORD-N2-OBJ-C16', domain: 'obj', nom: 'Mettre en forme un tableau' },
      { code: 'WORD-N2-PUB-C21', domain: 'pub', nom: 'Créer une table des matières' },
      { code: 'WORD-N3-ENV-C01', domain: 'env', nom: 'Options avancées' },
      { code: 'WORD-N3-PUB-C17', domain: 'pub', nom: 'Effectuer un publipostage' }
    ]
  },
  POWERPOINT: {
    id: 'powerpoint',
    name: 'PowerPoint',
    levels: {
      1: { id: 'n1', nom: 'Débutant' },
      2: { id: 'n2', nom: 'Avancé' }
    },
    competencies: [
      { code: 'POWERPOINT-N1-ENV-C01', domain: 'env', nom: 'Ouvrir PowerPoint' },
      { code: 'POWERPOINT-N1-ENV-C02', domain: 'env', nom: 'Enregistrer une présentation' },
      { code: 'POWERPOINT-N1-ENV-C03', domain: 'env', nom: 'Identifier les différentes vues' },
      { code: 'POWERPOINT-N1-DIAP-C05', domain: 'diap', nom: 'Ajouter une nouvelle diapositive' },
      { code: 'POWERPOINT-N1-DIAP-C06', domain: 'diap', nom: 'Changer la mise en page' },
      { code: 'POWERPOINT-N1-CONT-C12', domain: 'cont', nom: 'Insérer une image' },
      { code: 'POWERPOINT-N1-CONT-C14', domain: 'cont', nom: 'Créer un SmartArt' },
      { code: 'POWERPOINT-N1-DIFF-C16', domain: 'diff', nom: 'Lancer un diaporama' },
      { code: 'POWERPOINT-N2-ENV-C01', domain: 'env', nom: 'Personnaliser le ruban' },
      { code: 'POWERPOINT-N2-DIAP-C05', domain: 'diap', nom: 'Utiliser le masque des diapositives' },
      { code: 'POWERPOINT-N2-CONT-C11', domain: 'cont', nom: 'Ajouter des animations' },
      { code: 'POWERPOINT-N2-DIFF-C18', domain: 'diff', nom: 'Enregistrer une vidéo' }
    ]
  },
  OUTLOOK: {
    id: 'outlook',
    name: 'Outlook',
    levels: {
      1: { id: 'n1', nom: 'Débutant' },
      2: { id: 'n2', nom: 'Avancé' }
    },
    competencies: [
      { code: 'OUTLOOK-N1-ENV-C01', domain: 'env', nom: 'Ouvrir Outlook' },
      { code: 'OUTLOOK-N1-ENV-C02', domain: 'env', nom: 'Naviguer entre les modules' },
      { code: 'OUTLOOK-N1-MESS-C05', domain: 'mess', nom: 'Rédiger et envoyer un message' },
      { code: 'OUTLOOK-N1-MESS-C06', domain: 'mess', nom: 'Ajouter un destinataire' },
      { code: 'OUTLOOK-N1-MESS-C09', domain: 'mess', nom: 'Joindre un fichier' },
      { code: 'OUTLOOK-N1-CAL-C13', domain: 'cal', nom: 'Créer un rendez-vous' },
      { code: 'OUTLOOK-N1-CONT-C17', domain: 'cont', nom: 'Créer un contact' },
      { code: 'OUTLOOK-N2-ENV-C01', domain: 'env', nom: 'Personnaliser le ruban' },
      { code: 'OUTLOOK-N2-MESS-C06', domain: 'mess', nom: 'Créer des règles' },
      { code: 'OUTLOOK-N2-CAL-C13', domain: 'cal', nom: 'Créer une réunion' },
      { code: 'OUTLOOK-N2-CONT-C19', domain: 'cont', nom: 'Créer un groupe de contacts' }
    ]
  }
};

function getQuestionsBySoftware() {
  const questions = {};
  
  for (const [software, config] of Object.entries(SOFTWARE)) {
    const softwareDir = path.join(QUESTIONS_DIR, software);
    questions[software] = { 1: [], 2: [], 3: [] };
    
    if (!fs.existsSync(softwareDir)) continue;
    
    const files = fs.readdirSync(softwareDir).filter(f => f.endsWith('.json'));
    
    for (const file of files) {
      const match = file.match(/(\w+)-(\d+)-BQ-(\d+)\.json/);
      if (match) {
        const level = parseInt(match[2]);
        if (questions[software][level]) {
          questions[software][level].push({
            file,
            level
          });
        }
      }
    }
    
    for (const level of [1, 2, 3]) {
      questions[software][level].sort((a, b) => a.file.localeCompare(b.file));
    }
  }
  
  return questions;
}

function generateAutoPositionnement(software, config) {
  const niveaux = [];
  
  for (const [levelKey, levelConfig] of Object.entries(config.levels)) {
    const levelNum = parseInt(levelKey);
    const competencies = config.competencies.filter(c => {
      const compLevel = c.code.match(/-N(\d+)-/)[1];
      return parseInt(compLevel) === levelNum;
    });
    
    niveaux.push({
      id: levelConfig.id,
      nom: levelConfig.nom,
      competences: competencies.map(c => ({
        code: c.code,
        nom: c.nom,
        reponses: {
          maitrise: ['Aucune', 'Moyenne', 'Acquise'],
          souhait: ['Oui', 'Non']
        }
      }))
    });
  }
  
  return {
    description: "Questionnaire d'auto-évaluation par compétences",
    niveaux
  };
}

function generateTestPositionnement(questions) {
  const niveaux = [];
  
  for (const [levelKey, levelConfig] of Object.entries(SOFTWARE.WORD.levels)) {
    const levelNum = parseInt(levelKey);
    const levelQuestions = questions.WORD[levelNum] || [];
    
    const qList = levelQuestions.map((q, idx) => {
      const fullPath = path.join(QUESTIONS_DIR, 'WORD', q.file);
      let competence = '';
      try {
        const questionData = JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
        competence = questionData.competencesCibles?.[0] || '';
      } catch (e) {}
      
      return {
        id: q.file.replace('.json', '-Q'),
        contenu: q.file,
        formationId: 'WORD',
        competencesCibles: competence ? [competence] : []
      };
    });
    
    niveaux.push({
      id: levelConfig.id,
      nom: levelConfig.nom,
      questions: qList
    });
  }
  
  return {
    description: "Test d'évaluation par questions",
    niveaux
  };
}

function main() {
  console.log('Loading database...');
  const db = JSON.parse(fs.readFileSync(DATABASE_FILE, 'utf-8'));
  
  const questions = getQuestionsBySoftware();
  console.log(`Questions: WORD=${questions.WORD[1].length + questions.WORD[2].length + questions.WORD[3].length}, POWERPOINT=${questions.POWERPOINT[1].length + questions.POWERPOINT[2].length}, OUTLOOK=${questions.OUTLOOK[1].length + questions.OUTLOOK[2].length}`);
  
  for (const [software, config] of Object.entries(SOFTWARE)) {
    const formationIndex = db.formations.findIndex(f => f.id === config.id.toLowerCase());
    if (formationIndex === -1) {
      console.log(`Formation ${config.id} non trouvée`);
      continue;
    }
    
    const autoPos = generateAutoPositionnement(software, config);
    const testPos = {
      description: "Test d'évaluation par questions",
      niveaux: []
    };
    
    // Generate testPositionnement for this software
    for (const [levelKey, levelConfig] of Object.entries(config.levels)) {
      const levelNum = parseInt(levelKey);
      const levelQuestions = questions[software][levelNum] || [];
      
      const qList = levelQuestions.map(q => {
        const fullPath = path.join(QUESTIONS_DIR, software, q.file);
        let competence = '';
        try {
          const questionData = JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
          competence = questionData.competencesCibles?.[0] || '';
        } catch (e) {}
        
        return {
          id: q.file.replace('.json', '-Q'),
          contenu: q.file,
          formationId: config.name.toUpperCase(),
          competencesCibles: competence ? [competence] : []
        };
      });
      
      testPos.niveaux.push({
        id: levelConfig.id,
        nom: levelConfig.nom,
        questions: qList
      });
    }
    
    // Replace positionnements
    db.formations[formationIndex].positionnements = {
      autoPositionnement: autoPos,
      testPositionnement: testPos
    };
    
    // Remove questionnaires_auto_positionnement
    delete db.formations[formationIndex].questionnaires_auto_positionnement;
    
    console.log(`Updated ${config.name}: autoPos + testPos (${testPos.niveaux.reduce((a,n) => a + n.questions.length, 0)} questions)`);
  }
  
  const outputFile = DATABASE_FILE.replace('.json', '.fixed.json');
  fs.writeFileSync(outputFile, JSON.stringify(db, null, 2));
  console.log(`\nWritten to ${outputFile}`);
}

main();
