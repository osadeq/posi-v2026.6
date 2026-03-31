const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const database = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'db/database.json'), 'utf-8'));
const programmes = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'db/programmes.json'), 'utf-8'));

const SOFTWARE = {
  WORD: { levels: { 0: 'n1', 1: 'n1', 2: 'n2', 3: 'n3' } },
  POWERPOINT: { levels: { 0: 'n1', 1: 'n1', 2: 'n2', 3: 'n3' } },
  OUTLOOK: { levels: { 0: 'n1', 1: 'n1', 2: 'n2', 3: 'n3' } }
};

const PROGRAM_MAP = {
  WORD: { n1: 'WORD-INIT', n2: 'WORD-INTER', n3: 'WORD-PERF' },
  POWERPOINT: { n1: 'POWERPOINT-INIT', n2: 'POWERPOINT-INTER', n3: 'POWERPOINT-PERF' },
  OUTLOOK: { n1: 'OUTLOOK-INIT', n2: 'OUTLOOK-INTER', n3: 'OUTLOOK-PERF' }
};

function getProgramme(programmeId) {
  return programmes.find(p => p.id === programmeId);
}

function calculatePrice(duree, tarifHoraire) {
  if (!duree) return 'Sur devis';
  return `${duree}h × ${tarifHoraire}€ = ${duree * tarifHoraire}€`;
}

function thetaToLevel(theta) {
  if (theta < -0.8) return { level: 0, nom: 'N0 - Novice', niveau: 'n1' };
  if (theta < 0) return { level: 1, nom: 'N1 - Initiation', niveau: 'n1' };
  if (theta < 1) return { level: 2, nom: 'N2 - Intermédiaire', niveau: 'n2' };
  return { level: 3, nom: 'N3 - Perfectionnement', niveau: 'n3' };
}

function testPositionnementPath(theta, formationId = 'WORD') {
  const software = formationId.toUpperCase();
  
  console.log('\n========== TEST-POSITIONNEMENT PATH (IRT) ==========');
  console.log(`Entrée: theta=${theta}, formation=${software}`);
  
  const levelInfo = thetaToLevel(theta);
  
  console.log(`\n1. Analyse IRT:`);
  console.log(`   - Theta mesuré: ${theta}`);
  console.log(`   - Niveau détecté: ${levelInfo.nom}`);
  
  const recommendedLevel = levelInfo.level + 1;
  const levelKey = `n${recommendedLevel}`;
  const programmeId = PROGRAM_MAP[software]?.[levelKey];
  
  if (!programmeId) {
    console.log(`\n2. Niveau détecté: N3 (Avancé)`);
    console.log(`\n3. Recommandation:`);
    console.log(`   - STATUT: Certification TOSA`);
    console.log(`   - Le candidat a un niveau avancé`);
    console.log(`   - Passage de la certification TOSA ${software} Expert`);
    console.log(`   - Prix certification: 90€`);
    
    return {
      theta,
      niveauDetecte: levelInfo.nom,
      recommandation: 'CERTIFICATION',
      formation: software
    };
  }
  
  const programme = getProgramme(programmeId);
  
  console.log(`\n2. Niveau recommandé (pour progresser): N${recommendedLevel}`);
  console.log(`\n3. Programme recommandé:`);
  console.log(`   - ID: ${programme.id}`);
  console.log(`   - Titre: ${programme.titre}`);
  console.log(`   - Durée: ${programme.duree || 'Sur mesure'}`);
  console.log(`   - Prix: ${calculatePrice(programme.duree, programme.tarifHoraire)}`);
  
  console.log(`\n4. Thèmes du programme:`);
  for (const theme of programme.themes) {
    console.log(`   - ${theme.id}: ${theme.titre}`);
  }
  
  return {
    theta,
    niveauDetecte: levelInfo.nom,
    niveauRecommande: levelKey,
    programme: programme.id,
    details: programme
  };
}

function testTestPositionnementAll() {
  console.log('\n========================================================');
  console.log('TEST: TestPositionnement (IRT) → Programme');
  console.log('========================================================\n');
  
  const testCases = [
    { theta: -1.5, formation: 'WORD', expected: 'WORD-INIT' },
    { theta: -0.9, formation: 'WORD', expected: 'WORD-INIT' },
    { theta: -0.5, formation: 'WORD', expected: 'WORD-INTER' },
    { theta: -0.1, formation: 'WORD', expected: 'WORD-INTER' },
    { theta: 0.5, formation: 'WORD', expected: 'WORD-PERF' },
    { theta: 1.2, formation: 'WORD', expected: 'CERTIFICATION' },
    { theta: -1.5, formation: 'POWERPOINT', expected: 'POWERPOINT-INIT' },
    { theta: -0.5, formation: 'POWERPOINT', expected: 'POWERPOINT-INTER' },
    { theta: 0.5, formation: 'POWERPOINT', expected: 'POWERPOINT-PERF' },
    { theta: 1.5, formation: 'POWERPOINT', expected: 'CERTIFICATION' },
    { theta: -1.5, formation: 'OUTLOOK', expected: 'OUTLOOK-INIT' },
    { theta: -0.5, formation: 'OUTLOOK', expected: 'OUTLOOK-INTER' },
    { theta: 0.5, formation: 'OUTLOOK', expected: 'OUTLOOK-PERF' },
    { theta: 1.5, formation: 'OUTLOOK', expected: 'CERTIFICATION' },
  ];
  
  let passed = 0;
  let failed = 0;
  
  for (const test of testCases) {
    console.log(`\n--- Test: theta=${test.theta}, formation=${test.formation} ---`);
    const result = testPositionnementPath(test.theta, test.formation);
    
    const resultProgram = result.programme || result.recommandation;
    if (resultProgram === test.expected) {
      console.log(`\n✅ PASSÉ: Recommandation = ${test.expected}`);
      passed++;
    } else {
      console.log(`\n❌ ÉCHOUÉ: Attendu=${test.expected}, Obtenu=${resultProgram}`);
      failed++;
    }
  }
  
  console.log('\n========================================================');
  console.log(`RÉSULTATS: ${passed} passed, ${failed} failed`);
  console.log('========================================================');
}

testTestPositionnementAll();
