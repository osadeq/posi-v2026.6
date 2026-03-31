# Base de Données TOSA - Documentation

## Résumé de la Base

| Logiciel | Niveaux | Domaines | Compétences | Questions IRT | Programmes |
|----------|---------|----------|-------------|---------------|------------|
| **Excel** | N1, N2, N3 | ENV, CALCUL, MFORME, GDONNEES | 103 | 111 | EXCEL-ATELIER, EXCEL-INIT, EXCEL-INTER, EXCEL-PERF |
| **Word** | N1, N2, N3 | ENV, SAISIE, MEP, OBJ, PUB | 60 | 5 (exemples) | WORD-INTRO, WORD-INTER, WORD-PERF |
| **PowerPoint** | N1, N2, N3 | ENV, DIAP, CONT, DIFF | 52 | 3 (exemples) | POWERPOINT-INTRO, POWERPOINT-INTER, POWERPOINT-PERF |
| **Outlook** | N1, N2, N3 | ENV, MESS, CAL, CONT | 60 | 3 (exemples) | OUTLOOK-INTRO, OUTLOOK-INTER, OUTLOOK-PERF |

**Total formations**: 4 logiciels  
**Total programmes**: 13 programmes  
**Total questions IRT**: 122 (111 Excel + exemples autres)

---

## Structure des Entités

### 1. Niveaux TOSA

| ID | Nom | Score Min | Score Max | Description |
|----|-----|-----------|-----------|-------------|
| n1 | Initiation | 1 | 350 | Découverte des fonctionnalités de base |
| n2 | Intermédiaire | 351 | 550 | Maîtrise des fonctions courantes |
| n3 | Perfectionnement | 551 | 1000 | Expertise et automatisation |

### 2. Domaines par Logiciel

#### Excel
- **ENV** : Environnement / Méthodes
- **CALCUL** : Calculs (Formules, Fonctions)
- **MFORME** : Mise en forme
- **GDONNEES** : Gestion des données

#### Word
- **ENV** : Environnement / Méthodes
- **SAISIE** : Saisie et mise en forme du texte
- **MEP** : Mise en page
- **OBJ** : Insertion d'objets
- **PUB** : Publipostage et longs documents

#### PowerPoint
- **ENV** : Environnement / Méthodes
- **DIAP** : Création et mise en forme des diapositives
- **CONT** : Contenu multimédia et animations
- **DIFF** : Présentation et diffusion

#### Outlook
- **ENV** : Environnement / Méthodes
- **MESS** : Gestion des messages
- **CAL** : Calendrier et rendez-vous
- **CONT** : Contacts et tâches

### 3. Convention de Nommage

#### Compétences
Format: `{logiciel}-{niveau}-{domaine}-{numéro}`

Exemples:
- `EXCEL-N1-ENV-C01` : Excel, Niveau 1, Environnement, Compétence 01
- `WORD-N2-SAISIE-C05` : Word, Niveau 2, Saisie, Compétence 05
- `POWERPOINT-N3-DIAP-C08` : PowerPoint, Niveau 3, Diapositives, Compétence 08

#### Questions IRT
Format: `{logiciel}-{niveau}-{domaine}-{numéro}.json`

Exemples:
- `EXCEL-N1-CALCUL-BQ-02.json`
- `WORD-N1-ENV-01.json`
- `OUTLOOK-N2-REGLES-01.json`

### 4. Structure d'une Question IRT

```json
{
  "question": "<p>Le texte de la question en HTML</p>",
  "reponses": {
    "A": "<p>Réponse A</p>",
    "B": "<p>Réponse B</p>",
    "C": "<p>Réponse C</p>",
    "D": "<p>Réponse D</p>"
  },
  "reponseCorrecte": "C",
  "feedbackPedagogique": "Explication de la bonne réponse",
  "competencesCibles": ["EXCEL-N1-ENV-C01"],
  "difficulty": 50,        // 0-100
  "discrimination": 1.2,   // N1=1.2, N2=1.4, N3=1.6
  "guessing": 0.25         // 0.25 pour QCM à 4 choix
}
```

### 5. Calibrage IRT

| Niveau | Difficulté | Discrimination | θ cible |
|--------|------------|----------------|---------|
| N1 | 38-46 | 1.2 | -1.2 à -0.4 |
| N2 | 48-55 | 1.4 | -0.2 à +0.5 |
| N3 | 58-65 | 1.6 | +0.8 à +1.5 |

Gaps volontaires: N1→N2 (46→48) et N2→N3 (55→58) pour discrimination nette aux seuils θ = -0.8 et θ = +1.

### 6. Relations entre Entités

```
Formation
├── Niveau (n1, n2, n3)
│   └── Domaine
│       └── Compétence [code]
│           └── Question IRT [référence dans questions/]
│
└── Auto-Positionnement
    └── Niveau (n1, n2, n3)
        └── Questions de référence [dans database.json]

Programme
└── référence → Compétences [codes]
```

---

## Programmes de Formation

### Excel
- **EXCEL-ATELIER** : Atelier tutoré individualisé
- **EXCEL-INIT** : Initiation (14h)
- **EXCEL-INTER** : Intermédiaire (21h)
- **EXCEL-PERF** : Perfectionnement (35h)

### Word
- **WORD-INTRO** : Initiation (14h)
- **WORD-INTER** : Intermédiaire (14h)
- **WORD-PERF** : Perfectionnement (21h)

### PowerPoint
- **POWERPOINT-INTRO** : Initiation (14h)
- **POWERPOINT-INTER** : Intermédiaire (14h)
- **POWERPOINT-PERF** : Perfectionnement (21h)

### Outlook
- **OUTLOOK-INTRO** : Initiation (7h)
- **OUTLOOK-INTER** : Intermédiaire (7h)
- **OUTLOOK-PERF** : Perfectionnement (14h)

---

## Fichiers de la Base de Données

| Fichier | Description |
|---------|-------------|
| `database.json` | Référentiel complet : formations, niveaux, domaines, compétences, questionnaires auto-positionnement |
| `programmes.json` | Catalogue des programmes de formation avec thèmes, activités et compétences cibles |
| `questions/*.json` | Banque de questions IRT avec paramètres (difficulté, discrimination, guessing) |
| `word_structure.json` | Structure Word exportée (backup) |
| `powerpoint_structure.json` | Structure PowerPoint exportée (backup) |
| `outlook_structure.json` | Structure Outlook exportée (backup) |
| `programmes_additionnels.json` | Programmes Word/PowerPoint/Outlook exportés (backup) |

---

## Prêt pour l'Extension

La base de données est maintenant prête pour l'intégration future des autres logiciels. Pour ajouter un nouveau logiciel:

1. Ajouter la formation dans `database.json` avec ses niveaux, domaines et compétences
2. Créer les questions IRT dans `questions/` avec le format standard
3. Ajouter les programmes dans `programmes.json`
4. Mettre à jour ce document

**Prochaines étapes suggérées:**
- [ ] Créer des banques complètes de questions pour Word (30+ questions)
- [ ] Créer des banques complètes pour PowerPoint (30+ questions)
- [ ] Créer des banques complètes pour Outlook (30+ questions)
- [ ] Créer des questions auto-positionnement pour chaque niveau
