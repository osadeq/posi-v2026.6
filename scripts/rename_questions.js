const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const QUESTIONS_DIR = path.join(ROOT_DIR, 'db/questions');

const SOFTWARE = {
  WORD: ['WORD', 'n1', 'n2', 'n3'],
  POWERPOINT: ['POWERPOINT', 'n1', 'n2'],
  OUTLOOK: ['OUTLOOK', 'n1', 'n2']
};

function main() {
  let renamed = 0;
  
  for (const [software, config] of Object.entries(SOFTWARE)) {
    const softwareDir = path.join(QUESTIONS_DIR, software);
    if (!fs.existsSync(softwareDir)) continue;
    
    const files = fs.readdirSync(softwareDir).filter(f => f.endsWith('.json'));
    
    for (const oldFile of files) {
      const fullPath = path.join(softwareDir, oldFile);
      const questionData = JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
      
      const competence = questionData.competencesCibles?.[0];
      if (competence) {
        const newFile = `${competence}.json`;
        const newPath = path.join(softwareDir, newFile);
        
        if (oldFile !== newFile) {
          fs.renameSync(fullPath, newPath);
          console.log(`${oldFile} -> ${newFile}`);
          renamed++;
        }
      }
    }
  }
  
  console.log(`\nRenamed ${renamed} files`);
}

main();
