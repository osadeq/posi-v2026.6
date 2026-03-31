const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const DATABASE_FILE = path.join(ROOT_DIR, 'db/database.json');
const QUESTIONS_DIR = path.join(ROOT_DIR, 'db/questions');

const SOFTWARE = {
  WORD: { id: 'word', name: 'Word' },
  POWERPOINT: { id: 'powerpoint', name: 'PowerPoint' },
  OUTLOOK: { id: 'outlook', name: 'Outlook' }
};

const LEVELS = {
  WORD: {
    1: { id: 'n1', nom: 'Initiation' },
    2: { id: 'n2', nom: 'Intermédiaire' },
    3: { id: 'n3', nom: 'Perfectionnement' }
  },
  POWERPOINT: {
    1: { id: 'n1', nom: 'Débutant' },
    2: { id: 'n2', nom: 'Avancé' }
  },
  OUTLOOK: {
    1: { id: 'n1', nom: 'Débutant' },
    2: { id: 'n2', nom: 'Avancé' }
  }
};

function getQuestionsBySoftware() {
  const questionsBySoftware = {};
  
  for (const [software, config] of Object.entries(SOFTWARE)) {
    const softwareDir = path.join(QUESTIONS_DIR, software);
    const levelKeys = Object.keys(LEVELS[software]).map(k => `n${k}`);
    questionsBySoftware[software] = {};
    for (const level of levelKeys) {
      questionsBySoftware[software][level] = [];
    }
    
    if (!fs.existsSync(softwareDir)) {
      continue;
    }
    
    const files = fs.readdirSync(softwareDir).filter(f => f.endsWith('.json'));
    
    for (const file of files) {
      const match = file.match(/(\w+)-(\d+)-BQ-(\d+)\.json/);
      if (match) {
        const level = `n${parseInt(match[2])}`;
        if (questionsBySoftware[software][level]) {
          questionsBySoftware[software][level].push({
            filename: file,
            num: parseInt(match[3])
          });
        }
      }
    }
    
    for (const level of levelKeys) {
      questionsBySoftware[software][level].sort((a, b) => a.num - b.num);
    }
  }
  
  return questionsBySoftware;
}

function generateQuestionnaire(software, config, questionsBySoftware) {
  const qs = questionsBySoftware[software];
  const softwareLevels = LEVELS[software];
  const niveaux = [];
  
  for (const [levelKey, levelConfig] of Object.entries(softwareLevels)) {
    const questions = [];
    const levelQuestions = qs[`n${levelKey}`];
    
    for (const q of levelQuestions) {
      questions.push({
        id: q.filename.replace('.json', '-Q'),
        contenu: q.filename,
        formationId: config.name.toUpperCase(),
        competencesCibles: []
      });
    }
    
    niveaux.push({
      id: levelConfig.id,
      nom: levelConfig.nom,
      questions
    });
  }
  
  return {
    id: `${config.id}-auto-positionnement`,
    titre: `Auto-Positionnement ${config.name}`,
    description: `Évaluez vos compétences sur Microsoft ${config.name}`,
    niveaux
  };
}

function updateDatabase() {
  console.log('Loading database.json...');
  const db = JSON.parse(fs.readFileSync(DATABASE_FILE, 'utf-8'));
  
  const questionsBySoftware = getQuestionsBySoftware();
  
  console.log('Updating questionnaires...');
  
  for (const [software, config] of Object.entries(SOFTWARE)) {
    const questionnaire = generateQuestionnaire(software, config, questionsBySoftware);
    
    const formationIndex = db.formations.findIndex(f => f.id === config.id.toLowerCase());
    if (formationIndex !== -1) {
      db.formations[formationIndex].questionnaires_auto_positionnement = questionnaire;
      console.log(`  Updated ${config.name}: ${questionnaire.niveaux.reduce((acc, n) => acc + n.questions.length, 0)} questions`);
    }
  }
  
  const outputFile = DATABASE_FILE.replace('.json', '.updated.json');
  fs.writeFileSync(outputFile, JSON.stringify(db, null, 2));
  console.log(`\nWritten to ${outputFile}`);
  console.log('Review the changes and replace database.json if satisfied.');
}

updateDatabase();
