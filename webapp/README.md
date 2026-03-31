# TOSA - Test de Positionnement Webapp (v2.2)

## Description
Application web candidate pour les tests de positionnement TOSA.
Stateless - pas de stockage local, envoi des résultats après soumission.

## Utilisation

### Methode 1 - Starter (Recommandée)
```bash
Double-cliquez sur: starter_webapp.bat
```

### Methode 2 - Manuelle
```bash
cd webapp
pip install -r requirements.txt
python app.py
```

- Accès
- URL: http://localhost:5000
- Pages disponibles:
  - `/` - Page d'accueil
  - `/identification` - Formulaire candidat simplifié (Infos, Objectifs et choix Novice/Test)
  - `/test-adaptatif` - Test QCM intelligent avec graphique d'évolution animé (Chart.js)
  - `/resultats` - Résultats avec programme recommandé
  - `/auto-positionnement` - Auto-évaluation
  - `/confirmation` - Confirmation après soumission

## Niveaux IRT (v2.2)
Le test adaptatif détecte 4 niveaux pour chaque logiciel (Excel, Word, PowerPoint, Outlook) :
- **Novice** : theta < -0.8 (Aucune connaissance du logiciel)
- **Débutant** : -0.8 ≤ theta < 0 (Connaît les bases essentielles)
- **Intermédiaire** : 0 ≤ theta < 1 (Maîtrise les fonctions courantes)
- **Avancé** : theta ≥ 1 (Expert, certification recommandée)

## Logiciels supportés
- **Excel** : Tableur (111 questions IRT disponibles)
- **Word** : Traitement de texte (structure complète, questions en cours)
- **PowerPoint** : Présentation (structure complète, questions en cours)
- **Outlook** : Messagerie (structure complète, questions en cours)

## Moteur IRT et Banque de Questions
- **Algorithme Aléatoire Pondéré** : Le moteur IRT choisit les questions au hasard parmi les 5 meilleures adaptées au niveau.
- **Affichage du niveau** : Le badge au-dessus de la question affiche "Débutant", "Intermédiaire" ou "Avancé" (au lieu du % de difficulté).
- **Base de 111 questions** : Questions sur Calculs, Données, Mise en Forme, Environnement.

## Nouveautés Visuelles et Outils de QA
- L'évaluation affiche la progression du niveau (Novice -> Expert) via une **courbe Chart.js**.
- Les points sont colorisés selon la justesse (Vert / Rouge).
- **Mode Debug intégré** : Bonnes réponses et feedbacks sous chaque question.

## Auto-Positionnement et Génération
- **UI Matricielle Premium** : Sélecteurs circulaires colorés.
- **Générateur JSON** : Plan de formation complet avec devis (45€/h).

## Format d'envoi des résultats
Les résultats sont sauvegardés dans `../tests_soumis.json` avec :
- candidat (nom, prénom, email, objectifs)
- formation, niveau, type
- réponses
- theta, level (n0/n1/n2/n3)
- timestamp

## Points Forts du Projet

Ce module represente la **face candidat** d'un systeme de positionnement TOSA professionnel :

1. **Test Adaptatif IRT** - Algorithme de selection intelligente des questions base sur la theorie de reponse aux items (modele 3PL)
2. **Visualisation Temps Reel** - Courbe d'evolution Chart.js montrant la progression theta
3. **Auto-Positionnement Premium** - Interface matricielle avec selecteurs circulaires colorés pour evaluation declarative
4. **Experience Candidat** - UI responsive, animations, feedback pedagogique
5. **Mode Debug** - Outils QA integres pour validation des questions
6. **Stateless** - Fonctionne sans stockage serveur, compatible Vercel/Moodle

## Roadmap et Evolutions

### Court terme
- [ ] Externaliser SECRET_KEY (securite)
- [ ] Tests unitaires IRT Engine
- [ ] Dockerfile pour deploiement facilite

### Moyen terme  
- [ ] Support i18n (FR/EN/ES)
- [x] Extension Word, PowerPoint et Outlook
- [ ] Mode hors-ligne (Service Worker)

### Long terme
- [ ] Calibration automatique IRT via ML
- [ ] Application mobile native
- [ ] Integration LMS (Moodle, Teams)

## Configuration pour Vercel
Déployer sur Vercel en ajoutant un fichier `vercel.json`:
```json
{
  "build": {
    "command": "pip install -r requirements.txt"
  },
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/app.py"
    }
  ]
}
```