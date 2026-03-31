# Roadmap - Intégration Questionnaires TOSA

## Historique des modifications

### 2026-03-31 - Intégration complète WORD, POWERPOINT, OUTLOOK

#### Travaux effectués

##### 1. Analyse et préparation
- Analyse du CDC (`cdc_integration_questionnaires.md`)
- Étude des compétences TOSA par logiciel
- Structure des référentiels (N1/N2/N3 pour WORD, 2 niveaux pour PPT/Outlook)
- Paramètres IRT définis dans le CDC

##### 2. Import des questions XML
- Source : `db/sources/Référentiels/Banque-Questions-Bureautique-20260331-1025.xml`
- Extraction des questions multichoice pour WORD, POWERPOINT, OUTLOOK
- Scripts créés :
  - `scripts/import_questions.js` - Import XML → JSON
  - `scripts/generate_mapping.js` - Génération mapping
  - `scripts/update_database.js` - Mise à jour database.json

##### 3. Génération de questions IRT
- Script : `scripts/generate_questions.js`
- Couverture des compétences TOSA par niveau
- Paramètres IRT calibrés selon CDC :
  - N1 : difficulty 38-46, discrimination 1.2
  - N2 : difficulty 48-55, discrimination 1.4 (PPT/Outlook: 52-62, disc 1.5)
  - N3 : difficulty 58-65, discrimination 1.6
- Questions générées :
  - WORD : 36 questions (N1: 14, N2: 11, N3: 11)
  - POWERPOINT : 29 questions (N1: 18, N2: 11)
  - OUTLOOK : 28 questions (N1: 15, N2: 13)

##### 4. Structure database.json corrigée
- `positionnements` avec :
  - `autoPositionnement` :问卷 d'auto-évaluation par compétences
  - `testPositionnement` : Test QCM par questions IRT
- Chaque question liée à ses compétences cibles
- Format de nommage : `LOGICIEL-NIVEAU-DOMAINE-COMP.json`

##### 5. Création des programmes ATELIER
- Source : PDF `db/sources/Référentiels/Programmes/`
- WORD-ATELIER : 7 thèmes (tous niveaux)
- POWERPOINT-ATELIER : 5 thèmes
- OUTLOOK-ATELIER : 5 thèmes

##### 6. Complément des programmes INIT/INTER/PERF
- WORD-INIT : +4 compétences
- WORD-INTER : +7 compétences
- WORD-PERF : +6 compétences
- POWERPOINT-INTER : +6 compétences
- Vérification : 100% des compétences TOSA couvertes

##### 7. Tests des chemins relationnels
- **Chemin 1** (autoPositionnement → Programme) :
  - Entrée : compétence + maîtrise + souhait
  - Logique : Besoin FORT/MOYEN → niveau compétence → programme correspondant
  - Résultat : 9 tests ✅

- **Chemin 2** (testPositionnement IRT → Programme) :
  - Entrée : theta (résultat IRT)
  - Logique CDC : theta → niveau actuel → niveau+1 (progression)
  - Tableau de correspondance :
    | Theta | Niveau | Programme |
    |-------|--------|-----------|
    | < -0.8 | N0 | INIT |
    | -0.8 à 0 | N1 | INTER |
    | 0 à 1 | N2 | PERF |
    | ≥ 1 | N3 | CERTIFICATION |
  - Résultat : 14 tests ✅

##### 8. Renommage
- INTRO → INIT (codification uniforme)
- Mise à jour programmes.json et scripts

---

## Résumé final

### Base de données

| Logiciel | Questions | Programmes |
|----------|-----------|------------|
| WORD | 36 | INIT, INTER, PERF, ATELIER |
| POWERPOINT | 29 | INIT, INTER, PERF, ATELIER |
| OUTLOOK | 28 | INIT, INTER, PERF, ATELIER |

### Fichiers créés/modifiés

```
posi-v2026.5/
├── db/
│   ├── database.json              # Référentiel TOSA complet
│   ├── programmes.json            # Programmes formation
│   ├── questions/
│   │   ├── WORD/                 # 36 questions IRT
│   │   ├── POWERPOINT/            # 29 questions IRT
│   │   └── OUTLOOK/               # 28 questions IRT
│   └── sources/Référentiels/      # Sources PDF/XML
├── scripts/
│   ├── import_questions.js        # Import XML
│   ├── generate_questions.js       # Génération IRT
│   ├── generate_mapping.js        # Mapping JSON
│   ├── update_database.js          # MAJ database
│   ├── fix_positionnements.js      # Structure positionnements
│   ├── fix_naming.js               # Nommage compétences
│   ├── rename_questions.js         # Renommage fichiers
│   ├── create_atelier.js          # Création ATELIER
│   ├── complement_programmes.js    # Complément compétences
│   ├── complement_ppt.js          # Complément PPT
│   ├── check_coherence.js         # Vérification compétences
│   ├── test_autoPositionnement_path.js    # Test chemin 1
│   └── test_testPositionnement_path.js    # Test chemin 2
└── roadmap/
    └── HISTORIQUE.md              # Ce document
```

### Statut

✅ **TOUTES LES TÂCHES TERMINÉES**

---

## Notes techniques

- Format questions : `LOGICIEL-NIVEAU-DOMAINE-COMP.json`
- Paramètres IRT : difficulty, discrimination, guessing
- Structure positionnements : `autoPositionnement` + `testPositionnement`
- Codification programmes : LOGICIEL-INIT, LOGICIEL-INTER, LOGICIEL-PERF, LOGICIEL-ATELIER

---

## Prochaines étapes (optionnelles)

1. **Traitement des images** : Extraction Base64 vers `images/bq/`
2. **Questions supplémentaires** : Enrichissement pool selon besoins
3. **Intégration webapp** : Connexion avec l'application Flask

---

## 2026-03-31 (suite) - Intégration Webapp + Dashboard

### Webapp - Mises à jour

#### Corrections apportées
1. **Codification programmes** : INTRO → INIT
   - `webapp/app.py` : programmes_map mis à jour
   - WORD-INIT, POWERPOINT-INIT, OUTLOOK-INIT

2. **Support multi-logiciels**
   - Questions IRT chargées : WORD (37), POWERPOINT (31), OUTLOOK (29)
   - Chargement dynamique par dossier `db/questions/{LOGICIEL}/`

3. **Flux novice**
   - Clic "Je suis novice" → Pas de test → Programme INIT
   - Résultats directs sans test IRT

#### Fichiers modifiés
- `webapp/app.py` : Correction programmes_map, flux novice

### Dashboard - Mises à jour

#### Corrections apportées
1. **level_map** : INTRO → INIT
   - WORD-INIT, POWERPOINT-INIT, OUTLOOK-INIT

#### Fichiers modifiés
- `dashboard/app.py` : level_map mis à jour

### Tests de validation

| Test | Résultat |
|------|----------|
| Formations disponibles | EXCEL, WORD, POWERPOINT, OUTLOOK ✅ |
| Questions IRT WORD | 37 ✅ |
| Questions IRT POWERPOINT | 31 ✅ |
| Questions IRT OUTLOOK | 29 ✅ |
| Programme novice WORD | WORD-INIT ✅ |
| Programme novice POWERPOINT | POWERPOINT-INIT ✅ |
| Programme novice OUTLOOK | OUTLOOK-INIT ✅ |
| Mapping IRT WORD | WORD-INIT/INTER/PERF/CERTIF ✅ |
| Mapping IRT POWERPOINT | POWERPOINT-INIT/INTER/PERF/CERTIF ✅ |
| Mapping IRT OUTLOOK | OUTLOOK-INIT/INTER/PERF/CERTIF ✅ |

### Flux validés

1. **Novice** : Clic "Je suis novice" → Programme INIT
2. **Test adaptatif IRT** : theta → niveau → niveau+1 → Programme progression
3. **Auto-positionnement** : Compétences → niveau → Programme

---

*Document mis à jour le 31 mars 2026 17:00*
*Dernière modification : Intégration webapp + dashboard WORD/POWERPOINT/OUTLOOK*

*Document mis à jour le 31 mars 2026*
*Dernière modification : Intégration webapp + dashboard WORD/POWERPOINT/OUTLOOK*
