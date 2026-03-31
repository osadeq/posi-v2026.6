# Modifications Webapp et Dashboard - Multi-Logiciels

## Résumé des modifications

Ce document décrit les modifications apportées à la webapp et au dashboard pour supporter la sélection et l'affichage de plusieurs logiciels (Excel, Word, PowerPoint, Outlook).

---

## 1. Webapp Candidate (`webapp/`)

### 1.1 Fichier `app.py`

#### Classe `IRTEngine` modifiée
- **Initialisation** : Ajout du paramètre `formation_id` pour filtrer les questions
- **Méthode `_load_all_questions`** : Filtre maintenant les questions par préfixe du logiciel (EXCEL, WORD, POWERPOINT, OUTLOOK)
- **Méthode `get_level`** : Retourne désormais le programme adapté selon le logiciel :
  - Excel → EXCEL-INIT, EXCEL-INTER, EXCEL-PERF
  - Word → WORD-INTRO, WORD-INTER, WORD-PERF
  - PowerPoint → POWERPOINT-INTRO, POWERPOINT-INTER, POWERPOINT-PERF
  - Outlook → OUTLOOK-INTRO, OUTLOOK-INTER, OUTLOOK-PERF
- **Méthodes `to_dict` et `from_dict`** : Sérialisent/désérialisent le `formation_id` pour persistance session

#### Route `identification` modifiée
- Récupère la formation sélectionnée dans le formulaire
- Pour les novices : redirige vers le programme d'introduction adapté au logiciel
- Initialise l'IRTEngine avec le bon `formation_id`

### 1.2 Templates modifiés

#### `identification.html`
- Formulaire déjà prêt avec sélecteur de formation (boucle Jinja sur `formations`)

#### `test_adaptatif.html`
- Ajout de l'affichage du nom de la formation en haut du test

#### `resultats.html`
- Ajout de l'affichage de la formation dans les informations candidat

---

## 2. Dashboard Admin (`dashboard/`)

### 2.1 Fichier `app.py`

#### Fonction `build_programme_from_test` modifiée
- **Mapping des programmes** : Ajout d'un dictionnaire `level_map` par formation :
  ```python
  level_map = {
      'excel': {...},
      'word': {...},
      'powerpoint': {...},
      'outlook': {...}
  }
  ```
- **Domaines dynamiques** : Remplacement du `domaines_map` fixe par un mapping adapté à chaque logiciel :
  - Excel : ENV, CALCUL, MFORME, GDONNEES
  - Word : ENV, SAISIE, MEP, OBJ, PUB
  - PowerPoint : ENV, DIAP, CONT, DIFF
  - Outlook : ENV, MESS, CAL, CONT

### 2.2 Templates

#### `tests.html`
- Colonne "Formation" déjà présente dans le tableau
- Affiche `{{ test.formation|upper }}`

#### `test_detail.html`
- Carte "Formation" déjà présente dans la grille d'informations
- Affiche `{{ test.formation|upper }}`

---

## 3. Fonctionnement

### Pour le candidat :
1. Sur la page d'accueil, choix du logiciel dans le sélecteur
2. Pendant le test, affichage du logiciel dans le titre
3. À la fin, programme recommandé adapté au logiciel choisi
4. Résultats sauvegardés avec le champ `formation` renseigné

### Pour l'administrateur :
1. Dans la liste des tests, colonne "Formation" indique le logiciel
2. Dans le détail d'un test, carte "Formation" affiche le logiciel
3. L'analyse du test génère le programme adapté au logiciel
4. Les domaines de compétences sont adaptés au type de logiciel

---

## 4. Tests à effectuer

### Webapp
- [ ] Sélectionner Excel et vérifier que les questions EXCEL-* sont posées
- [ ] Sélectionner Word et vérifier que les questions WORD-* sont posées
- [ ] Choisir "Novice" et vérifier que EXCEL-INIT / WORD-INTRO etc. est proposé

### Dashboard
- [ ] Vérifier que les tests affichent la bonne formation
- [ ] Analyser un test Word et vérifier que WORD-INTER/PERF est proposé
- [ ] Vérifier que les domaines sont bien ceux du logiciel concerné

---

## 5. Améliorations futures

- [ ] Ajouter des icônes pour chaque logiciel dans l'interface
- [ ] Permettre le filtrage des tests par logiciel
- [ ] Créer des statistiques par logiciel (répartition des niveaux)
