import json
import os
from datetime import datetime

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_DIR = os.path.join(os.path.dirname(BASE_DIR), 'db')

def build_auto_rapport(data):
    """
    Construit un objet JSON de compte-rendu d'auto-positionnement structuré
    avec même structure que IRT : themes_a_former, themes_par_domaine, comp_par_domaine.
    """
    candidat = data.get('candidat', {})
    formation_id = data.get('formation', '')
    niveau_id = data.get('niveau', '')
    reponses = data.get('reponses', [])

    # Détermination dynamique du programme recommandé
    base_prog = formation_id.upper()
    level_suffix = {'n1': 'INIT', 'n2': 'INTER', 'n3': 'PERF'}
    
    # Word, PPT, et Outlook utilisent INTRO au lieu de INIT pour le niveau 1
    if formation_id.lower() in ['word', 'powerpoint', 'outlook'] and niveau_id == 'n1':
        prog_id = f"{base_prog}-INTRO"
    else:
        prog_id = f"{base_prog}-{level_suffix.get(niveau_id, 'INIT')}"

    prog_path = os.path.join(DB_DIR, 'programmes.json')
    all_progs = []
    if os.path.exists(prog_path):
        with open(prog_path, 'r', encoding='utf-8') as f:
            all_progs = json.load(f)

    target_prog = next((p for p in all_progs if p['id'] == prog_id), None)
    if not target_prog and all_progs:
        # Fallback intelligent
        target_prog = next((p for p in all_progs if p['id'].startswith(base_prog)), all_progs[0])
    elif not target_prog:
        target_prog = {}

    db_path = os.path.join(DB_DIR, 'database.json')
    database = {}
    if os.path.exists(db_path):
        with open(db_path, 'r', encoding='utf-8') as f:
            database = json.load(f)

    # Charger database.json pour accéder aux intitulés des compétences et construire la map des domaines
    comp_intitles = {}
    domaines_map = {'AUTRE': {'id': 'UNK', 'nom': 'Autres'}}
    
    for formation_item in database.get('formations', []):
        if formation_item['id'].lower() == formation_id.lower():
            # Construction de la map des domaines pour ce logiciel spécifique
            d_idx = 1
            for niveau_item in formation_item.get('niveaux', []):
                for domaine in niveau_item.get('domaines', []):
                    # Trouver le code du domaine via une de ses compétences
                    for comp in domaine.get('competences', []):
                        comp_code = comp.get('code', '')
                        comp_intitles[comp_code] = comp.get('nom', '')
                        parts = comp_code.split('-')
                        if len(parts) > 2:
                            dom_code = parts[2]
                            if dom_code not in domaines_map:
                                domaines_map[dom_code] = {
                                    'id': f'D{d_idx}',
                                    'nom': domaine.get('nom', dom_code)
                                }
                                d_idx += 1

    # "Besoins" = Souhait Oui et Maitrise != Acquise
    reponses_a_former = [r for r in reponses if r.get('souhait') == 'Oui' and r.get('maitrise') != 'Acquise']
    codes_retenus = [r['code'] for r in reponses_a_former]

    themes_a_former = []
    themes_par_domaine_dict = {}

    for theme in target_prog.get('themes', []):
        theme_competences = []
        for cibl in theme.get('competencesCibles', []):
            if cibl in codes_retenus:
                r = next((resp for resp in reponses_a_former if resp['code'] == cibl), None)
                if r:
                    comp_nom = comp_intitles.get(cibl, r.get('nom', cibl))
                    theme_competences.append({
                        'code': cibl,
                        'nom': comp_nom,
                        'maitrise': r.get('maitrise', 'Non acquise'),
                        'souhait': r.get('souhait', 'Oui')
                    })

        if not theme_competences:
            continue

        dom_codes_in_theme = set()
        for c in theme_competences:
            parts = c['code'].split('-')
            dc = parts[2] if len(parts) > 2 else 'AUTRE'
            dom_codes_in_theme.add(dc)

        theme_dict = {
            "id_theme": theme.get('id', ''),
            "nom": theme.get('titre', ''),
            "niveau_besoin": "fort",
            "duree_estimee": len(theme_competences) * 0.5,
            "nb_questions": len(theme_competences),
            "contenu_programme": theme.get('activites', []),
            "description": theme.get('description', ''),
            "domaine_tosa": [domaines_map.get(dc, domaines_map['AUTRE'])['id'] for dc in dom_codes_in_theme],
            "domaine_noms": [domaines_map.get(dc, domaines_map['AUTRE'])['nom'] for dc in dom_codes_in_theme],
            "competences_tosa": [f"[{c['code']}]" for c in theme_competences],
            "competences_noms": [c['nom'] for c in theme_competences],
            "comp_par_domaine": []
        }

        for dc in sorted(dom_codes_in_theme):
            d_info = domaines_map.get(dc, domaines_map['AUTRE'])
            comps_in_d = [c for c in theme_competences if c['code'].split('-')[2] == dc]
            comps_display = [f"{c['nom']} ({c['code'].split('-')[1]})" for c in comps_in_d]

            theme_dict["comp_par_domaine"].append({
                "id_domaine": d_info['id'],
                "nom_domaine": d_info['nom'],
                "competences": comps_display
            })

            if dc not in themes_par_domaine_dict:
                themes_par_domaine_dict[dc] = {
                    "id_domaine": d_info['id'],
                    "nom_domaine": d_info['nom'],
                    "competences_noms": [],
                    "competences_tosa": []
                }
            for c in comps_in_d:
                comp_display = f"{c['nom']} ({c['code'].split('-')[1]})"
                if comp_display not in themes_par_domaine_dict[dc]["competences_noms"]:
                    themes_par_domaine_dict[dc]["competences_noms"].append(comp_display)
                    themes_par_domaine_dict[dc]["competences_tosa"].append(c['code'])

        themes_a_former.append(theme_dict)

    duree_totale = sum(t['duree_estimee'] for t in themes_a_former)
    prix_total = duree_totale * 45

    timestamp = datetime.now()
    nom_cand = candidat.get('nom', 'X').replace(' ', '_')
    prenom_cand = candidat.get('prenom', 'Y').replace(' ', '_')

    report = {
        "id": f"PROG-AUTO-{nom_cand}_{prenom_cand}_{timestamp.strftime('%Y%m%d_%H%M%S')}",
        "type_test": "Auto-Positionnement",
        "candidat": {
            'nom': candidat.get('nom', ''),
            'prenom': candidat.get('prenom', ''),
            'email': candidat.get('email', ''),
            'objectifs': candidat.get('objectifs', '')
        },
        "formation": formation_id,
        "niveau": niveau_id,
        "programme_id": target_prog.get('id', ''),
        "programme_nom": target_prog.get('titre', ''),
        "themes": themes_a_former,
        "themes_par_domaine": list(themes_par_domaine_dict.values()),
        "duree_estimee": round(duree_totale, 1),
        "cout_estime": round(prix_total, 2),
        "timestamp": timestamp.isoformat()
    }

    save_dir = os.path.join(DB_DIR, "rapports_autoposi")
    os.makedirs(save_dir, exist_ok=True)
    filename = f"Rapport_Auto_{nom_cand}_{prenom_cand}_{timestamp.strftime('%Y%m%d_%H%M%S')}.json"
    with open(os.path.join(save_dir, filename), 'w', encoding='utf-8') as f:
        json.dump(report, f, ensure_ascii=False, indent=2)

    return report
