const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const PROGRAMMES_FILE = path.join(ROOT_DIR, 'db/programmes.json');

const programmes = JSON.parse(fs.readFileSync(PROGRAMMES_FILE, 'utf-8'));

const COMPLEMENTS = {
  'POWERPOINT-INTER': [
    {
      themeId: 'T01',
      addCompetences: ['POWERPOINT-N2-ENV-C03'],
      addActivites: ['Protéger une présentation (mot de passe, restriction)']
    },
    {
      themeId: 'T02',
      addCompetences: ['POWERPOINT-N2-DIAP-C05', 'POWERPOINT-N2-DIAP-C07'],
      addActivites: [
        'Modifier le masque des diapositives',
        'Utiliser les mises en page personnalisées'
      ]
    },
    {
      themeId: 'T03',
      addCompetences: ['POWERPOINT-N2-CONT-C13', 'POWERPOINT-N2-CONT-C15'],
      addActivites: [
        'Modifier et mettre en forme un graphique SmartArt',
        'Insérer un lien hypertexte vers une autre slide, un fichier ou une URL'
      ]
    },
    {
      themeId: 'T04',
      addCompetences: ['POWERPOINT-N2-DIFF-C20'],
      addActivites: ['Préparer des documents de travail à distribuer (notes, handouts)']
    }
  ]
};

for (const [progId, modifications] of Object.entries(COMPLEMENTS)) {
  const prog = programmes.find(p => p.id === progId);
  if (!prog) {
    console.log(`Programme ${progId} non trouvé`);
    continue;
  }
  
  for (const mod of modifications) {
    const theme = prog.themes.find(t => t.id === mod.themeId);
    if (theme) {
      for (const comp of mod.addCompetences) {
        if (!theme.competencesCibles.includes(comp)) {
          theme.competencesCibles.push(comp);
        }
      }
      for (const act of mod.addActivites) {
        if (!theme.activites.includes(act)) {
          theme.activites.push(act);
        }
      }
      console.log(`Updated ${progId}: theme ${mod.themeId} +${mod.addCompetences.length} compétences`);
    }
  }
}

fs.writeFileSync(PROGRAMMES_FILE, JSON.stringify(programmes, null, 2));
console.log('\nProgrammes saved!');
