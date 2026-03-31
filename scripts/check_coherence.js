const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const programmes = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'db/programmes.json'), 'utf-8'));
const database = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'db/database.json'), 'utf-8'));

function getCompetences(formationId, niveauId) {
  const formation = database.formations.find(f => f.id === formationId.toLowerCase());
  if (!formation) return [];
  
  const niveau = formation.niveaux.find(n => n.id === niveauId);
  if (!niveau || !niveau.domaines) return [];
  
  const competences = [];
  for (const domain of niveau.domaines) {
    if (domain.competences) {
      for (const comp of domain.competences) {
        competences.push(comp.code);
      }
    }
  }
  return competences;
}

function getCompetencesFromProgramme(programmeId) {
  const prog = programmes.find(p => p.id === programmeId);
  if (!prog || !prog.themes) return [];
  
  const competences = new Set();
  for (const theme of prog.themes) {
    if (theme.competencesCibles) {
      for (const comp of theme.competencesCibles) {
        competences.add(comp);
      }
    }
  }
  return Array.from(competences);
}

console.log('=== Vérification cohérence compétences TOSA ===\n');

const programmeMap = {
  'WORD-INIT': { formation: 'word', niveau: 'n1' },
  'WORD-INTER': { formation: 'word', niveau: 'n2' },
  'WORD-PERF': { formation: 'word', niveau: 'n3' },
  'POWERPOINT-INIT': { formation: 'powerpoint', niveau: 'n1' },
  'POWERPOINT-INTER': { formation: 'powerpoint', niveau: 'n2' },
  'POWERPOINT-PERF': { formation: 'powerpoint', niveau: 'n3' },
  'OUTLOOK-INIT': { formation: 'outlook', niveau: 'n1' },
  'OUTLOOK-INTER': { formation: 'outlook', niveau: 'n2' },
  'OUTLOOK-PERF': { formation: 'outlook', niveau: 'n3' }
};

for (const [progId, config] of Object.entries(programmeMap)) {
  const expected = getCompetences(config.formation, config.niveau);
  const covered = getCompetencesFromProgramme(progId);
  
  const expectedSet = new Set(expected);
  const coveredSet = new Set(covered);
  
  const missing = expected.filter(c => !coveredSet.has(c));
  const extra = covered.filter(c => !expectedSet.has(c));
  
  console.log(`${progId} (${config.formation} ${config.niveau}):`);
  console.log(`  Compétences attendues: ${expected.length}`);
  console.log(`  Compétences couvertes: ${covered.length}`);
  if (missing.length > 0) {
    console.log(`  ⚠️  MANQUANTES (${missing.length}): ${missing.join(', ')}`);
  }
  if (extra.length > 0) {
    console.log(`  ⚡ SUPPLÉMENTAIRES (${extra.length}): ${extra.join(', ')}`);
  }
  console.log('');
}
