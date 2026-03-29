#!/usr/bin/env python3
"""
Fusionner les tests générés avec tests_soumis.json
Ajoute type_test si absent pour compatibilité
"""
import json
import os

base_dir = os.path.dirname(os.path.abspath(__file__))
generated_file = os.path.join(base_dir, 'tests_profiles_generated.json')
target_file = os.path.join(base_dir, 'tests_soumis.json')

# Charger les tests générés
with open(generated_file, 'r', encoding='utf-8') as f:
    generated_data = json.load(f)

# Charger les tests existants
with open(target_file, 'r', encoding='utf-8') as f:
    existing_tests = json.load(f)

# Ajouter les tests générés (convertir le dict en list)
profile_tests = list(generated_data.values())

# Assurer que tous les tests ont type_test
for test in existing_tests:
    if 'type_test' not in test:
        test['type_test'] = 'Questionnaire IRT' if test.get('type') == 'testPositionnement' else 'Auto-Positionnement'

all_tests = existing_tests + profile_tests

# Sauvegarder
with open(target_file, 'w', encoding='utf-8') as f:
    json.dump(all_tests, f, ensure_ascii=False, indent=2)

print(f"[OK] {len(profile_tests)} tests ajoutes a {target_file}")
print(f"     Total: {len(all_tests)} tests")
