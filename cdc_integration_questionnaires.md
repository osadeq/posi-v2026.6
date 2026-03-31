# Cahier des Charges : Intégration des Questionnaires WORD, PowerPoint et OUTLOOK

## Objectif Général
Réorganiser et importer la base de données des questions pour les logiciels **WORD**, **PowerPoint** et **OUTLOOK** en suivant scrupuleusement le modèle et la structure déjà mis en place pour **EXCEL**.

## Ressources et Sources de Données
- **Fichier Source Principal** : `db/sources/Référentiels/Banque-Questions-Bureautique-20260331-1025.xml` (Format Moodle XML).
- **Modèle de Données** : `db/database.struct.exemple.json` (Structure cible à respecter pour `database.json`).
- **Référentiels TOSA** : `db/sources/Référentiels/TOSA/` (Fichiers PDF contenant les listes de compétences).
- **Programmes de Formation** : `db/sources/Référentiels/Programmes/` (Fichiers PDF détaillant les thèmes et activités).

## Tâches à Réaliser

### 1. Extraction et Structuration des Référentiels (Skills)
- Extraire les compétences TOSA (Codes, Intitulés, Domaines) pour WORD, PowerPoint et OUTLOOK.
- Mettre à jour la section `formations` dans `db/database.json`.

### 2. Intégration des Programmes de Formation
- Ajouter les programmes pour les nouveaux logiciels dans `db/programmes.json`.
- Respecter le découpage par Niveaux (Initiation, Intermédiaire, Perfectionnement) et par Ateliers.

### 3. Importation et Conversion des Questions
- Analyser les rubriques du fichier XML ayant le préfixe `Banque-Questions-Bureautique/Banque-Questions-`.
- Convertir les questions multichoix en fichiers JSON individuels.
- Enregistrer les fichiers dans les sous-dossiers respectifs :
  - `db/questions/WORD/`
  - `db/questions/POWERPOINT/`
  - `db/questions/OUTLOOK/`
- Gérer l'extraction et le stockage des images (format Base64 vers fichiers physiques dans `/images/bq/`).

### 4. Mapping et Métadonnées
- Assurer le lien entre chaque question et son code de compétence TOSA.
- Déterminer la difficulté de chaque question (basée sur le niveau N1, N2, N3).
- Configurer les paramètres IRT (Discrimination, Guessing).

## Contraintes Techniques
- La structure de la base de données doit être identique à l'exemple fourni.
- Les dossiers de questions doivent être organisés par logiciel.
- Les chemins d'accès doivent être dynamiques pour supporter la structure multi-logiciels.

---
*(Horodatage : 31/03/2026 14:06:40)*
