const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const database = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'db/database.json'), 'utf-8'));
const programmes = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'db/programmes.json'), 'utf-8'));

const SOFTWARE = {
  WORD: { levels: { 1: 'n1', 2: 'n2', 3: 'n3' } },
  POWERPOINT: { levels: { 1: 'n1', 2: 'n2', 3: 'n3' } },
  OUTLOOK: { levels: { 1: 'n1', 2: 'n2', 3: 'n3' } }
};

const PROGRAM_MAP = {
  WORD: { n1: 'WORD-INIT', n2: 'WORD-INTER', n3: 'WORD-PERF' },
  POWERPOINT: { n1: 'POWERPOINT-INIT', n2: 'POWERPOINT-INTER', n3: 'POWERPOINT-PERF' },
  OUTLOOK: { n1: 'OUTLOOK-INIT', n2: 'OUTLOOK-INTER', n3: 'OUTLOOK-PERF' }
};

function getCompetenceLevel(competenceCode) {
  const match = competenceCode.match(/-N(\d)-/);
  return match ? parseInt(match[1]) : null;
}

function getSoftwareFromCompetence(competenceCode) {
  if (competenceCode.startsWith('WORD-')) return 'WORD';
  if (competenceCode.startsWith('POWERPOINT-')) return 'POWERPOINT';
  if (competenceCode.startsWith('OUTLOOK-')) return 'OUTLOOK';
  return null;
}

function getProgramme(programmeId) {
  return programmes.find(p => p.id === programmeId);
}

function calculatePrice(duree, tarifHoraire) {
  if (!duree) return 'Sur devis';
  return `${duree}h × ${tarifHoraire}€ = ${duree * tarifHoraire}€`;
}

function autoPositionnementPath(competenceCode, maitrise, souhait) {
  console.log('\n========== AUTO-POSITIONNEMENT PATH ==========');
  console.log(`Entrée: compétence=${competenceCode}, maîtrise=${maitrise}, souhait=${souhait}`);
  
  const software = getSoftwareFromCompetence(competenceCode);
  if (!software) {
    console.log('ERREUR: Logiciel non reconnu');
    return null;
  }
  
  const level = getCompetenceLevel(competenceCode);
  if (!level) {
    console.log('ERREUR: Niveau non reconnu dans le code compétence');
    return null;
  }
  
  const hasNeed = (maitrise === 'Aucune' || maitrise === 'Moyenne') && souhait === 'Oui';
  
  console.log(`\n1. Analyse du besoin:`);
  console.log(`   - Logiciel: ${software}`);
  console.log(`   - Niveau compétence: N${level}`);
  console.log(`   - Besoin identifié: ${hasNeed ? 'OUI' : 'NON'}`);
  
  if (!hasNeed) {
    console.log('\n   → Pas de besoin de formation détecté');
    console.log('   → Aucune action recommandée');
    return null;
  }
  
  const levelKey = `n${level}`;
  const programmeId = PROGRAM_MAP[software][levelKey];
  const programme = getProgramme(programmeId);
  
  console.log(`\n2. Niveau détecté: N${level} (${software})`);
  console.log(`\n3. Programme recommandé:`);
  console.log(`   - ID: ${programme.id}`);
  console.log(`   - Titre: ${programme.titre}`);
  console.log(`   - Durée: ${programme.duree || 'Sur mesure'}`);
  console.log(`   - Prix: ${calculatePrice(programme.duree, programme.tarifHoraire)}`);
  
  console.log(`\n4. Thèmes du programme:`);
  for (const theme of programme.themes) {
    console.log(`   - ${theme.id}: ${theme.titre}`);
    console.log(`     Compétences: ${theme.competencesCibles.join(', ')}`);
  }
  
  return {
    competence: competenceCode,
    niveau: levelKey,
    programme: programme.id,
    details: programme
  };
}

function testAutoPositionnementAll() {
  console.log('\n========================================================');
  console.log('TEST: AutoPositionnement → Programme pour tous logiciels');
  console.log('========================================================\n');
  
  const testCases = [
    { competence: 'WORD-N1-ENV-C01', maitrise: 'Aucune', souhait: 'Oui', expected: 'WORD-INIT' },
    { competence: 'WORD-N2-ENV-C01', maitrise: 'Moyenne', souhait: 'Oui', expected: 'WORD-INTER' },
    { competence: 'WORD-N3-PUB-C17', maitrise: 'Aucune', souhait: 'Oui', expected: 'WORD-PERF' },
    { competence: 'POWERPOINT-N1-ENV-C01', maitrise: 'Aucune', souhait: 'Oui', expected: 'POWERPOINT-INIT' },
    { competence: 'POWERPOINT-N2-ENV-C01', maitrise: 'Moyenne', souhait: 'Oui', expected: 'POWERPOINT-INTER' },
    { competence: 'POWERPOINT-N3-CONT-C11', maitrise: 'Aucune', souhait: 'Oui', expected: 'POWERPOINT-PERF' },
    { competence: 'OUTLOOK-N1-MESS-C05', maitrise: 'Aucune', souhait: 'Oui', expected: 'OUTLOOK-INIT' },
    { competence: 'OUTLOOK-N2-MESS-C06', maitrise: 'Moyenne', souhait: 'Oui', expected: 'OUTLOOK-INTER' },
    { competence: 'OUTLOOK-N3-CAL-C11', maitrise: 'Aucune', souhait: 'Oui', expected: 'OUTLOOK-PERF' },
  ];
  
  let passed = 0;
  let failed = 0;
  
  for (const test of testCases) {
    console.log(`\n--- Test: ${test.competence} ---`);
    const result = autoPositionnementPath(test.competence, test.maitrise, test.souhait);
    
    if (result && result.programme === test.expected) {
      console.log(`\n✅ PASSÉ: Programme recommandé = ${test.expected}`);
      passed++;
    } else {
      console.log(`\n❌ ÉCHOUÉ: Attendu=${test.expected}, Obtenu=${result?.programme || 'Aucun'}`);
      failed++;
    }
  }
  
  console.log('\n========================================================');
  console.log(`RÉSULTATS: ${passed} passed, ${failed} failed`);
  console.log('========================================================');
}

testAutoPositionnementAll();
