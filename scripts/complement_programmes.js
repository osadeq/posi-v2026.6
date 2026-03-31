const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const PROGRAMMES_FILE = path.join(ROOT_DIR, 'db/programmes.json');

const programmes = JSON.parse(fs.readFileSync(PROGRAMMES_FILE, 'utf-8'));

const COMPLEMENTS = {
  'WORD-INIT': [
    {
      themeId: 'T02',
      addCompetences: ['WORD-N1-SAISIE-C10', 'WORD-N1-SAISIE-C13', 'WORD-N1-SAISIE-C14'],
      addActivites: [
        'Utiliser la poignée de recopie pour les séries',
        'Modifier la couleur du texte et le surlignage',
        'Utiliser le correcteur orthographique et grammatical'
      ]
    },
    {
      themeId: 'T03',
      addCompetences: ['WORD-N1-MEP-C18'],
      addActivites: ['Modifier l\'alignement des paragraphes (gauche, centre, droite, justifié)']
    }
  ],
  'WORD-INTER': [
    {
      themeId: 'T01',
      addCompetences: ['WORD-N2-ENV-C02', 'WORD-N2-ENV-C03', 'WORD-N2-ENV-C04'],
      addActivites: [
        'Utiliser les modes d\'affichage (lecture, page web, ébauche, plan)',
        'Enregistrer un document au format PDF',
        'Protéger un document (lecture seule, mot de passe)'
      ]
    },
    {
      themeId: 'T02',
      addCompetences: ['WORD-N2-SAISIE-C08'],
      addActivites: ['Gérer les renvois à la ligne automatiques']
    },
    {
      themeId: 'T03',
      addCompetences: ['WORD-N2-MEP-C12', 'WORD-N2-MEP-C15'],
      addActivites: [
        'Insérer un saut de colonne',
        'Créer une page de garde professionnelle'
      ]
    },
    {
      themeId: 'T05',
      addCompetences: ['WORD-N2-PUB-C20'],
      addActivites: ['Créer un document maître avec sous-documents']
    }
  ],
  'WORD-PERF': [
    {
      themeId: 'T01',
      addCompetences: ['WORD-N3-ENV-C02', 'WORD-N3-ENV-C03', 'WORD-N3-ENV-C04'],
      addActivites: [
        'Enregistrer et exécuter des macros simples',
        'Comparer et fusionner des documents',
        'Gérer les versions de documents (suivi des modifications)'
      ]
    },
    {
      themeId: 'T02',
      addCompetences: ['WORD-N3-SAISIE-C07', 'WORD-N3-SAISIE-C08'],
      addActivites: [
        'Insérer des champs dynamiques (date, numéro de page, auteur)',
        'Créer un document réutilisable avec contrôles de contenu (Quick Parts)'
      ]
    },
    {
      themeId: 'T06',
      addCompetences: ['WORD-N3-PUB-C20'],
      addActivites: ['Créer des références croisées dynamiques']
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
