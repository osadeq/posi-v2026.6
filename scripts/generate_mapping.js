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
      console.log(`  Directory not found: ${softwareDir}`);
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

function generateMapping(questionsBySoftware) {
  const mapping = {};
  
  for (const [software, config] of Object.entries(SOFTWARE)) {
    const qs = questionsBySoftware[software];
    const softwareLevels = LEVELS[software];
    const levels = [];
    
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
      
      levels.push({
        id: levelConfig.id,
        nom: levelConfig.nom,
        questions
      });
    }
    
    mapping[software] = {
      id: `${config.id}-auto-positionnement`,
      titre: `Auto-Positionnement ${config.name}`,
      description: `Évaluez vos compétences sur Microsoft ${config.name}`,
      niveaux: levels
    };
  }
  
  return mapping;
}

function main() {
  console.log('Generating mapping for database.json...\n');
  
  const questionsBySoftware = getQuestionsBySoftware();
  const mapping = generateMapping(questionsBySoftware);
  
  console.log('Mapping generated:');
  for (const [software, config] of Object.entries(SOFTWARE)) {
    const m = mapping[software];
    let total = 0;
    for (const level of m.niveaux) {
      total += level.questions.length;
    }
    console.log(`  ${config.name}: ${total} questions`);
  }
  
  console.log('\nJSON output (to replace in database.json):');
  console.log(JSON.stringify(mapping, null, 2));
}

main();
