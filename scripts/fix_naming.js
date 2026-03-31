const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const DATABASE_FILE = path.join(ROOT_DIR, 'db/database.json');
const QUESTIONS_DIR = path.join(ROOT_DIR, 'db/questions');

function getQuestionInfo(filename) {
  const fullPath = path.join(QUESTIONS_DIR, filename);
  
  // Extract software from folder
  const software = fullPath.includes('WORD') ? 'WORD' : 
                   fullPath.includes('POWERPOINT') ? 'POWERPOINT' : 'OUTLOOK';
  
  const questionDir = path.join(QUESTIONS_DIR, software);
  const filePath = path.join(questionDir, filename);
  
  if (!fs.existsSync(filePath)) {
    return { id: filename.replace('.json', ''), contenu: filename, competence: '' };
  }
  
  try {
    const questionData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const competence = questionData.competencesCibles?.[0] || '';
    
    if (competence) {
      return {
        id: competence,
        contenu: `${competence}.json`,
        competence
      };
    }
  } catch (e) {}
  
  return { id: filename.replace('.json', ''), contenu: filename, competence: '' };
}

function main() {
  console.log('Loading database...');
  const db = JSON.parse(fs.readFileSync(DATABASE_FILE, 'utf-8'));
  
  let updated = 0;
  
  for (const formation of db.formations) {
    if (!formation.positionnements?.testPositionnement) continue;
    
    for (const niveau of formation.positionnements.testPositionnement.niveaux) {
      for (const question of niveau.questions) {
        const info = getQuestionInfo(question.contenu);
        
        if (info.competence) {
          question.id = info.id;
          question.contenu = info.contenu;
          question.competencesCibles = [info.competence];
          updated++;
        }
      }
    }
  }
  
  console.log(`Updated ${updated} questions with correct naming`);
  
  fs.writeFileSync(DATABASE_FILE, JSON.stringify(db, null, 2));
  console.log('Database saved');
}

main();
