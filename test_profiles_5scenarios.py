#!/usr/bin/env python3
"""
Script de génération de 5 profils de test pour validation du système IRT
Génère des tests avec des stratégies de réponse différentes basées sur les niveaux attendus
"""

import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'webapp'))

from app import IRTEngine
import json
import random
from datetime import datetime

# ============================================================================
# Stratégies de réponse (functions que retournent le question_id ou "WRONG_ANSWER")
# ============================================================================

def answer_novice_brut(question):
    """Profil 1: Toutes les mauvaises réponses"""
    return "WRONG_ANSWER"

def answer_debutant_faible(question):
    """Profil 2: 58% de bonnes réponses aléatoires"""
    return question['reponseCorrecte'] if random.random() < 0.58 else "WRONG_ANSWER"

def answer_debutant_fort(question):
    """Profil 3: 55% de bonnes réponses aléatoires"""
    return question['reponseCorrecte'] if random.random() < 0.55 else "WRONG_ANSWER"

def answer_intermediaire(question):
    """Profil 4: 70% de bonnes réponses aléatoires"""
    return question['reponseCorrecte'] if random.random() < 0.70 else "WRONG_ANSWER"

def answer_avance(question):
    """Profil 5: 100% de bonnes réponses"""
    return question['reponseCorrecte']

# ============================================================================
# Fonction helper pour convertir "WRONG_ANSWER" en vraie réponse
# ============================================================================

def get_wrong_answer(question):
    """Retourne une vraie mauvaise réponse pour une question"""
    reponse_correcte = question.get('reponseCorrecte', 'A')
    reponses = question.get('reponses', {})

    # Essayer de trouver une réponse qui n'est pas la bonne
    for key in ['A', 'B', 'C', 'D']:
        if key in reponses and key != reponse_correcte:
            return key

    # Fallback: retourner n'importe quelle réponse sauf la bonne
    return 'A' if reponse_correcte != 'A' else 'B'

# ============================================================================
# Profils de candidats
# ============================================================================

PROFILES = [
    {
        'id': 'P1',
        'name': 'NOVICE_BRUT',
        'email': 'novice_brut@test.com',
        'strategy': answer_novice_brut,
        'expected_level': 'n0',
        'theta_range': (-2.5, -1.2)
    },
    {
        'id': 'P2',
        'name': 'DEBUTANT_FAIBLE',
        'email': 'debutant_faible@test.com',
        'strategy': answer_debutant_faible,
        'expected_level': 'n1',
        'theta_range': (-0.7, -0.3)
    },
    {
        'id': 'P3',
        'name': 'DEBUTANT_FORT',
        'email': 'debutant_fort@test.com',
        'strategy': answer_debutant_fort,
        'expected_level': 'n1',
        'theta_range': (-0.2, 0.2)
    },
    {
        'id': 'P4',
        'name': 'INTERMEDIAIRE',
        'email': 'intermediaire@test.com',
        'strategy': answer_intermediaire,
        'expected_level': 'n2',
        'theta_range': (0.3, 0.9)
    },
    {
        'id': 'P5',
        'name': 'AVANCE',
        'email': 'avance@test.com',
        'strategy': answer_avance,
        'expected_level': 'n3',
        'theta_range': (1.0, 3.0)
    }
]

# ============================================================================
# Génération des tests
# ============================================================================

def generate_test_profile(profile, questions_path):
    """
    Génère un test complet pour un profil donné

    Args:
        profile: Dict avec id, name, email, strategy, expected_level, theta_range
        questions_path: Chemin vers le dossier db/questions

    Returns:
        Dict avec les données du test
    """

    print(f"\n  Génération du profil {profile['name']}...", end=' ')

    # Créer une instance IRTEngine
    irt = IRTEngine(questions_path, max_questions=30, min_se=0.3, min_questions=15)

    answers_log = []
    question_count = 0

    # Boucle de test adaptatif
    while not irt.is_finished():
        q = irt.get_next_question()
        if not q:
            break

        # Appliquer la stratégie
        answer = profile['strategy'](q)

        # Convertir "WRONG_ANSWER" en vraie réponse
        if answer == "WRONG_ANSWER":
            answer = get_wrong_answer(q)

        # Enregistrer la réponse via l'IRTEngine
        irt.answer_question(q['_id'], answer)

        # Logger la réponse
        answers_log.append({
            'questionId': q['_id'],
            'reponse': answer
        })

        question_count += 1

    # Calculer les résultats
    results = irt.get_results()

    # Construire le test final
    test_data = {
        'id': f"TEST-{profile['id']}-{datetime.now().strftime('%Y%m%d%H%M%S')}",
        'candidat': {
            'nom': profile['name'],
            'prenom': 'Test',
            'email': profile['email'],
            'objectifs': f"Validation profil {profile['name']}"
        },
        'formation': 'excel',
        'niveau': 'debutant',
        'type': 'testPositionnement',
        'type_test': 'Questionnaire IRT',
        'reponses': answers_log,
        'theta': results['theta'],
        'level': results['level'],
        'level_name': results['level_name'],
        'programme': results['programme'],
        'se': results['se'],
        'questions_answered': results['questions_answered'],
        'confidence': results['confidence'],
        'timestamp': datetime.now().isoformat()
    }

    # Vérification du résultat
    theta_in_range = (profile['theta_range'][0] <= results['theta'] <= profile['theta_range'][1])
    level_correct = (results['level'] == profile['expected_level'])
    status = '[OK]' if (level_correct and theta_in_range) else '[CHECK]'

    print(f"{status} theta={results['theta']:.3f} (expected: {profile['theta_range']}) "
          f"level={results['level']} ({results['level_name']}) "
          f"questions={results['questions_answered']}")

    return test_data

# ============================================================================
# Main
# ============================================================================

def main():
    print("\n" + "="*80)
    print("GENERATEUR DE PROFILS DE TEST - IRT TOSA")
    print("="*80)

    # Chemins
    base_dir = os.path.dirname(os.path.abspath(__file__))
    questions_path = os.path.join(base_dir, 'db', 'questions')
    output_file = os.path.join(base_dir, 'tests_profiles_generated.json')

    # Vérifier que le dossier des questions existe
    if not os.path.exists(questions_path):
        print(f"\n[ERREUR] Le dossier {questions_path} n'existe pas!")
        return False

    print(f"\n[DOSSIER] {questions_path}")

    # Compter les questions
    questions_count = len([f for f in os.listdir(questions_path) if f.endswith('.json')])
    print(f"[QUESTIONS] Nombre: {questions_count}")

    # Générer les 5 profils
    print(f"\n[GENERATION] Profils de test:")

    generated_tests = {}
    for profile in PROFILES:
        test_data = generate_test_profile(profile, questions_path)
        generated_tests[profile['name']] = test_data

    # Sauvegarder en JSON
    print(f"\n[SAUVEGARDE] Resultats...")
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(generated_tests, f, ensure_ascii=False, indent=2)

    print(f"   Fichier: {output_file}")

    # Résumé
    print("\n" + "="*80)
    print("RESUME DES PROFILS GENERES")
    print("="*80)

    for profile_name, test_data in generated_tests.items():
        print(f"\n{profile_name}:")
        print(f"  theta:        {test_data['theta']:.3f}")
        print(f"  Niveau:       {test_data['level']} ({test_data['level_name']})")
        print(f"  Programme:    {test_data['programme']}")
        print(f"  Questions:    {test_data['questions_answered']}")
        print(f"  SE:           {test_data['se']:.3f}")
        print(f"  Confiance:    {test_data['confidence']:.1f}%")
        print(f"  ID Test:      {test_data['id']}")

    print("\n" + "="*80)
    print("[OK] Generation terminie avec succes!")
    print("="*80 + "\n")

    return True

if __name__ == '__main__':
    success = main()
    sys.exit(0 if success else 1)
