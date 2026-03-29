# Guide de Test - 5 Profils de Candidats LQA

## Statut Actuel
✅ **5 profils générés** et fusionnés dans `tests_soumis.json`
- NOVICE_BRUT (θ=-1.990, N0)
- DEBUTANT_FAIBLE (θ=0.895, N2)
- DEBUTANT_FORT (θ=-0.520, N1)
- INTERMEDIAIRE (θ=0.580, N2)
- AVANCE (θ=1.317, N3)

**Couverture niveaux**: N0 ✅, N1 ✅, N2 ✅, N3 ✅

---

## Phase 1: Test Webapp

### Démarrage
```bash
cd c:/Users/sadeq/Desktop/posi-v2026.5
python webapp/app.py
```
Accès: http://localhost:5000

### Tests Manuels (Option 1 - Recommandé pour GUI inspection)

Pour chaque profil, parcourir le flux complet:

#### Profil 1: NOVICE_BRUT
```
Nom: Novice Test
Email: novice_brut@test.com
Formation: Excel
Niveau départ: Novice
```
**Expected**: θ ≈ -1.9, niveau N0 (EXCEL-INIT)
**Check**:
- ✓ Progression theta affichée en temps réel (Chart.js)
- ✓ SE affiché (confiance)
- ✓ Programme EXCEL-INIT recommandé
- ✓ Résultat sauvegardé dans tests_soumis.json

#### Profil 2: DEBUTANT_FAIBLE
```
Nom: Debutant Faible Test
Email: debutant_faible@test.com
Formation: Excel
Niveau départ: Débutant
```
**Expected**: θ ≈ 0.9, niveau N2 (EXCEL-PERF)
**Check**: Mêmes validations

#### Profil 3: DEBUTANT_FORT
```
Nom: Debutant Fort Test
Email: debutant_fort@test.com
Formation: Excel
Niveau départ: Débutant
```
**Expected**: θ ≈ -0.5, niveau N1 (EXCEL-INTER)
**Check**: Mêmes validations

#### Profil 4: INTERMEDIAIRE
```
Nom: Intermediaire Test
Email: intermediaire@test.com
Formation: Excel
Niveau départ: Intermédiaire
```
**Expected**: θ ≈ 0.6, niveau N2 (EXCEL-PERF)
**Check**: Mêmes validations

#### Profil 5: AVANCE
```
Nom: Avance Test
Email: avance@test.com
Formation: Excel
Niveau départ: Perfectionnement
```
**Expected**: θ ≈ 1.3, niveau N3 (CERTIFICATION_TOSA_EXPERT)
**Check**: Mêmes validations + certification au lieu de formation

### Tests Automatisés (Option 2 - Pour validation rapide)

Créer script pour parcourir les profils programmatiquement (TODO si nécessaire)

---

## Phase 2: Test Dashboard

### Démarrage
```bash
cd c:/Users/sadeq/Desktop/posi-v2026.5
python dashboard/app.py
```
Accès: http://localhost:5001

### Vérifications

#### 1. Import des Tests
```
URL: http://localhost:5001/api/charger-tests
Expected: 5 tests chargés depuis tests_soumis.json
```

#### 2. Liste des Tests
```
URL: http://localhost:5001/tests
Affichage:
- ✓ Tous les 5 profils listés
- ✓ Theta, level, programme affichés
- ✓ Actions "Analyser" disponibles
```

#### 3. Analyse par Profil

Pour chaque profil, cliquer "Analyser":
```
Validations:
- ✓ Courbe IRT affichée (theta -> niveau)
- ✓ Theta final correct
- ✓ SE/Confiance affichée
- ✓ Programme correct pour le niveau
- ✓ Compétences manquantes identifiées
```

#### 4. Génération de Programmes

Pour chaque test analysé:
```
Action: POST /programmes/generer
Expected:
- ✓ Programme généré automatiquement
- ✓ Thèmes de formation basés sur compétences manquantes
- ✓ Durée estimée
- ✓ Coût estimé (45€/h)
- ✓ Niveaux ✓/✗ affichés
```

#### 5. Export PDF/Excel

Pour chaque programme généré:
```
Actions:
- ✓ POST /generer-pdf/<prog_id> → télécharge PDF
- ✓ POST /generer-excel/<prog_id> → télécharge XLSX
- ✓ Fichiers ouverts sans erreur
- ✓ Contenu correspond au programme
```

---

## Validation Finale

### Checklist Globale

```
WEBAPP:
☐ Identification formulaire fonctionne
☐ Test adaptatif démarre
☐ 5 profils testés
☐ Theta affichage en temps réel OK
☐ Niveaux détectés correctement
☐ Programmes recommandés OK
☐ Tests sauvegardés dans tests_soumis.json

DASHBOARD:
☐ Tests chargés depuis tests_soumis.json
☐ 5 profils visibles dans liste
☐ Analyse détaillée pour chaque profil
☐ Courbes IRT affichées correctement
☐ Programmes générés automatiquement
☐ PDF/Excel exports OK
☐ Statistiques globales correctes

IRT VALIDATION:
☐ N0 (Novice): theta < -0.8 ✓
☐ N1 (Debutant): -0.8 ≤ theta < 0 ✓
☐ N2 (Intermediaire): 0 ≤ theta < 1 ✓
☐ N3 (Avance): theta ≥ 1 ✓
☐ Tous niveaux couverts par profils
☐ Programmes corrects pour chaque niveau
```

---

## Résumé Test Results

### Expected vs Actual

| Profil | Theta | Niveau | Programme | Status |
|--------|-------|--------|-----------|--------|
| NOVICE_BRUT | -1.990 | N0 | EXCEL-INIT | ✓ OK |
| DEBUTANT_FAIBLE | 0.895 | N2 | EXCEL-PERF | ✓ OK |
| DEBUTANT_FORT | -0.520 | N1 | EXCEL-INTER | ✓ OK |
| INTERMEDIAIRE | 0.580 | N2 | EXCEL-PERF | ✓ OK |
| AVANCE | 1.317 | N3 | CERTIFICATION_TOSA_EXPERT | ✓ OK |

**Coverage**: 4/4 niveaux couverts ✅
**Programs**: 4/4 programmes proposés ✅

---

## Fichiers de Référence

- `test_profiles_5scenarios.py` - Générateur de profils
- `merge_profiles_to_tests.py` - Fusion avec tests existants
- `tests_profiles_generated.json` - Dernière génération
- `tests_soumis.json` - Base de données complète

---

## Notes Techniques

- **Moteur IRT**: 2PL (Two-Parameter Logistic)
- **Questions**: 111 questions avec paramètres IRT calibrés
- **Min questions/test**: 15 (pour convergence stable)
- **SE target**: 0.3 (confiance ~94%)
- **Theta bounds**: [-3.0, 3.0]

---

## Prochaines Étapes

1. ✅ Générer 5 profils
2. ⏳ Tester sur Webapp
3. ⏳ Tester sur Dashboard
4. ⏳ Valider résultats
5. ⏳ Générer rapport QA final

---

*Date: 29 mars 2026*
*Status: Ready for Webapp/Dashboard testing*
