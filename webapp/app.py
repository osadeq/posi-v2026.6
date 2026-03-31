"""
Webapp Candidate - Test de Positionnement TOSA
Application avec test adaptatif IRT
"""
import json
import os
from flask import Flask, render_template, request, jsonify, session, redirect, url_for, send_from_directory
from datetime import datetime
from rapport_builder import build_auto_rapport

app = Flask(__name__)
app.config['SECRET_KEY'] = 'tosa-positionnement-key-irt-2024'

# Paths
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH = os.path.join(BASE_DIR, 'db')
QUESTIONS_PATH = os.path.join(DB_PATH, 'questions')

def load_json(filename):
    """Charge un fichier JSON depuis le dossier db"""
    path = os.path.join(DB_PATH, filename)
    if os.path.exists(path):
        with open(path, 'r', encoding='utf-8') as f:
            return json.load(f)
    return None

# Import IRT Engine
import math

class IRTEngine:
    """Moteur IRT pour test adaptatif"""
    
    def __init__(self, questions_path, formation_id='excel', max_questions=30, min_se=0.0, min_questions=30):
        self.questions_path = questions_path
        self.formation_id = formation_id.upper()
        self.max_questions = max_questions
        self.min_se = min_se
        self.min_questions = min_questions
        self.all_questions = self._load_all_questions()
        self.answered_questions = []
        self.theta = 0.0
        self.se = 5.0
        self.theta_history = []
        self.correct_history = []
        self.answers = {}
        self.niveau_depart: str = ""
        self.consecutive_fails = 0
        self.exit_reason = None
        
    def _load_all_questions(self):
        """Charge toutes les questions depuis le sous-dossier logiciel ou la racine"""
        questions = []
        
        # Chemins possibles : sous-dossier spécifique (ex: db/questions/EXCEL) ou racine
        possible_dirs = []
        specific_dir = os.path.join(self.questions_path, self.formation_id)
        if os.path.isdir(specific_dir):
            possible_dirs.append(specific_dir)
        if os.path.isdir(self.questions_path):
            possible_dirs.append(self.questions_path)
            
        loaded_ids = set()
        for directory in possible_dirs:
            for filename in os.listdir(directory):
                if filename.endswith('.json') and filename.upper().startswith(self.formation_id):
                    q_id = filename.replace('.json', '')
                    if q_id in loaded_ids:
                        continue
                        
                    filepath = os.path.join(directory, filename)
                    try:
                        with open(filepath, 'r', encoding='utf-8') as f:
                            q = json.load(f)
                            q['_id'] = q_id
                            questions.append(q)
                            loaded_ids.add(q_id)
                    except Exception as e:
                        print(f"Error loading {filepath}: {e}")
        return questions
    
    def _prob_correct(self, theta, difficulty, discrimination=1.0, guessing=0.25):
        d = (difficulty - 50) / 10.0
        z = discrimination * (theta - d)
        z = max(-7, min(7, z))
        p = guessing + (1 - guessing) / (1 + math.exp(-z))
        return p
    
    def _update_theta_se(self, question, is_correct):
        difficulty = question.get('difficulty', 50)
        a = question.get('discrimination', 1.0)
        c = question.get('guessing', 0.25)
        
        p = self._prob_correct(self.theta, difficulty, a, c)
        q = 1 - p
        
        if p > 0.001 and p < 0.999:
            info = (a ** 2) * ((p - c) ** 2) / ((1 - c) * p * q + 1e-10)
        else:
            info = 0.001
        
        if info > 0.0001:
            new_se = 1 / math.sqrt(1 / (self.se ** 2) + info)
        else:
            new_se = self.se
        
        learning_rate = max(0.1, min(new_se ** 2, 0.5))
        delta = learning_rate * a * (1 - p) if is_correct else -learning_rate * a * p
        self.theta += delta
        
        self.se = max(0.2, min(3.0, new_se))
        self.theta = max(-3.0, min(3.0, self.theta))
        self.theta_history.append(float(round(self.theta, 3)))
        self.correct_history.append(bool(is_correct))
        
        if is_correct:
            self.consecutive_fails = 0
        else:
            self.consecutive_fails += 1
    
    def get_next_question(self):
        import random
        available = [q for q in self.all_questions if q['_id'] not in self.answered_questions]
        if not available:
            return None
        
        scored_questions = []
        for q in available:
            difficulty = (q.get('difficulty', 50) - 50) / 10.0
            distance = abs(difficulty - self.theta)
            score = -distance + self.se * 0.3
            scored_questions.append((score, q))
            
        scored_questions.sort(key=lambda x: x[0], reverse=True)
        top_candidates = [item[1] for item in scored_questions[:5]]
        
        return random.choice(top_candidates)
    
    def answer_question(self, question_id, answer):
        question = next((q for q in self.all_questions if q['_id'] == question_id), None)
        if not question:
            return
        
        self.answered_questions.append(question_id)
        is_correct = answer == question.get('reponseCorrecte', '')
        self.answers[question_id] = {'answer': answer, 'correct': is_correct}
        self._update_theta_se(question, is_correct)
    
    def is_finished(self):
        count = len(self.answered_questions)
        # Standard rules
        if count >= self.max_questions:
            return True
        if self.se <= self.min_se and count >= self.min_questions:
            return True
            
        # Early Exit 1: Seuil de Certitude Statistique (Fisher Info)
        # Si après 15 questions, le haut de l'intervalle de confiance (95%) 
        # est encore sous le niveau Intermédiaire (theta=0), on arrête.
        if count >= 15 and (self.theta + 1.645 * self.se < 0):
            self.exit_reason = "statistical_certainty"
            return True
            
        # Early Exit 2: Indice de Découragement
        # Si 5 échecs consécutifs en zone très basse, on arrête de "sonder le vide".
        if self.consecutive_fails >= 5 and self.theta < -1.5:
            self.exit_reason = "discouragement_prevention"
            return True
            
        return False
    
    def get_level(self):
        """
        Règle unifiée basée uniquement sur theta :
          theta < -0.8  → N0 Novice
          theta < 0     → N1 Débutant
          theta < 1     → N2 Intermédiaire
          theta >= 1    → N3 Avancé
          
        Programme adapté selon le logiciel:
        - EXCEL: EXCEL-INIT, EXCEL-INTER, EXCEL-PERF, CERTIFICATION_TOSA_EXPERT
        - WORD: WORD-INTRO, WORD-INTER, WORD-PERF, CERTIFICATION_TOSA_EXPERT
        - POWERPOINT: POWERPOINT-INTRO, POWERPOINT-INTER, POWERPOINT-PERF, CERTIFICATION_TOSA_EXPERT
        - OUTLOOK: OUTLOOK-INTRO, OUTLOOK-INTER, OUTLOOK-PERF, CERTIFICATION_TOSA_EXPERT
        """
        # Mapping des programmes par logiciel
        programmes_map = {
            'EXCEL': ['EXCEL-INIT', 'EXCEL-INTER', 'EXCEL-PERF', 'CERTIFICATION_TOSA_EXPERT'],
            'WORD': ['WORD-INIT', 'WORD-INTER', 'WORD-PERF', 'CERTIFICATION_TOSA_EXPERT'],
            'POWERPOINT': ['POWERPOINT-INIT', 'POWERPOINT-INTER', 'POWERPOINT-PERF', 'CERTIFICATION_TOSA_EXPERT'],
            'OUTLOOK': ['OUTLOOK-INIT', 'OUTLOOK-INTER', 'OUTLOOK-PERF', 'CERTIFICATION_TOSA_EXPERT']
        }
        
        prog_list = programmes_map.get(self.formation_id, ['EXCEL-INIT', 'EXCEL-INTER', 'EXCEL-PERF', 'CERTIFICATION_TOSA_EXPERT'])
        
        if self.theta < -0.8:
            return "n0", "Novice", prog_list[0]
        elif self.theta < 0:
            return "n1", "Débutant", prog_list[1]
        elif self.theta < 1:
            return "n2", "Intermédiaire", prog_list[2]
        else:
            return "n3", "Avancé", prog_list[3]
    
    def get_results(self):
        level_id, level_name, programme = self.get_level()
        
        is_early_exit = self.exit_reason is not None
        elegant_message = ""
        
        if self.exit_reason == "statistical_certainty":
            elegant_message = "Votre base de connaissances actuelle est une excellente fondation. Plutôt que de continuer à vous tester, nous vous suggérons de commencer dès maintenant à explorer les modules supérieurs pour élargir votre maîtrise."
        elif self.exit_reason == "discouragement_prevention":
            elegant_message = "Nous avons perçu que ce logiciel vous est encore peu familier. C'est une opportunité passionnante ! Nous écourtons ce test pour vous proposer immédiatement un parcours d'initiation conçu pour vous donner confiance rapidement."
            
        return {
            "theta": round(self.theta, 3),
            "se": round(self.se, 3),
            "questions_answered": len(self.answered_questions),
            "level": level_id,
            "level_name": level_name,
            "programme": programme,
            "confidence": max(0, min(100, 100 - self.se * 30)),
            "is_early_exit": is_early_exit,
            "elegant_message": elegant_message,
            "exit_reason": self.exit_reason
        }
    
    def to_dict(self):
        """Sérialiser pour la session"""
        return {
            'theta': self.theta,
            'se': self.se,
            'answered_questions': self.answered_questions,
            'theta_history': self.theta_history,
            'correct_history': getattr(self, 'correct_history', []),
            'answers': self.answers,
            'niveau_depart': self.niveau_depart,
            'formation_id': self.formation_id,
            'consecutive_fails': self.consecutive_fails,
            'exit_reason': self.exit_reason
        }
    
    @classmethod
    def from_dict(cls, data, questions_path):
        """Désérialiser depuis la session"""
        formation_id = data.get('formation_id', 'excel')
        engine = cls(questions_path, formation_id=formation_id)
        engine.theta = data.get('theta', 0.0)
        engine.se = data.get('se', 5.0)
        engine.answered_questions = data.get('answered_questions', [])
        engine.theta_history = data.get('theta_history', [])
        engine.correct_history = data.get('correct_history', [])
        engine.answers = data.get('answers', {})
        engine.niveau_depart = data.get('niveau_depart', '')
        engine.consecutive_fails = data.get('consecutive_fails', 0)
        engine.exit_reason = data.get('exit_reason', None)
        return engine


# Load reference data
def get_formations():
    db = load_json('database.json')
    if db and 'formations' in db:
        return [{'id': f['id'], 'nom': f['nom']} for f in db['formations']]
    return []

# Routes
@app.route('/images/<path:filename>')
def serve_images(filename):
    return send_from_directory(os.path.join(BASE_DIR, 'webapp', 'images'), filename)

@app.route('/')
def index():
    return render_template('index.html', formations=get_formations())

@app.route('/identification', methods=['GET', 'POST'])
def identification():
    # Nettoyage pour confidentialité (éviter que le candidat suivant ne voie les données)
    session.pop('last_auto_data', None)
    if request.method == 'POST':
        action = request.form.get('action_niveau', 'test')
        niveau = 'novice' if action == 'novice' else 'debutant'
        formation = request.form.get('formation', 'excel')
        
        session['candidat'] = {
            'nom': request.form.get('nom', ''),
            'prenom': request.form.get('prenom', ''),
            'email': request.form.get('email', ''),
            'formation': formation,
            'niveau': niveau,
            'objectifs': request.form.get('objectifs', ''),
            'timestamp': datetime.now().isoformat()
        }
        
        # Mapping des programmes par logiciel
        programmes_map = {
            'excel': 'EXCEL-INIT',
            'word': 'WORD-INIT',
            'powerpoint': 'POWERPOINT-INIT',
            'outlook': 'OUTLOOK-INIT'
        }
        
        if niveau == 'novice':
            prog_novice = programmes_map.get(formation.lower(), 'EXCEL-INIT')
            results = {
                "theta": -2.0,
                "se": 0.0,
                "questions_answered": 0,
                "level": "n0",
                "level_name": "Novice",
                "programme": prog_novice,
                "confidence": 100
            }
            return render_template('resultats.html', results=results, candidat=session.get('candidat', {}))
        
        irt = IRTEngine(QUESTIONS_PATH, formation_id=formation)
        irt.niveau_depart = niveau
        
        if niveau == 'debutant':
            irt.theta = -0.5
            irt.se = 2.5
        elif niveau == 'intermediaire':
            irt.theta = 0.5
            irt.se = 2.5
        elif niveau == 'perfectionnement':
            irt.theta = 1.5
            irt.se = 2.5
        
        irt.theta_history = [float(irt.theta)]
        irt.correct_history = [None]
        
        session['irt_engine'] = irt.to_dict()
        return redirect(url_for('test_adaptatif'))
    
    formations = get_formations()
    return render_template('identification.html', formations=formations, niveau_par_defaut='n1')

@app.route('/test-adaptatif')
def test_adaptatif():
    irt_data = session.get('irt_engine')
    if not irt_data:
        return redirect(url_for('identification'))
    
    irt = IRTEngine.from_dict(irt_data, QUESTIONS_PATH)
    question = irt.get_next_question()
    
    if not question or irt.is_finished():
        results = irt.get_results()
        return render_template('resultats.html', 
                            results=results, 
                            candidat=session.get('candidat', {}))
    
    ch = getattr(irt, 'correct_history', [])
    correct_count = sum(1 for c in ch if c is True)
    wrong_count = sum(1 for c in ch if c is False)
    
    return render_template('test_adaptatif.html',
                          question=question,
                          irt_data=irt.to_dict(),
                          progress=len(irt.answered_questions),
                          max_questions=irt.max_questions,
                          theta_history=irt.theta_history,
                          correct_history=ch,
                          correct_count=correct_count,
                          wrong_count=wrong_count,
                          confidence=max(0, min(100, round((1 - irt.se / 5) * 100))),
                          candidat=session.get('candidat', {}))

@app.route('/api/answer', methods=['POST'])
def api_answer():
    data = request.get_json()
    question_id = data.get('questionId')
    answer = data.get('answer')
    
    irt_data = session.get('irt_engine')
    if not irt_data:
        return jsonify({'error': 'Session expirée'}), 400
    
    irt = IRTEngine.from_dict(irt_data, QUESTIONS_PATH)
    irt.answer_question(question_id, answer)
    
    # Save updated engine
    session['irt_engine'] = irt.to_dict()
    
    # Check if finished
    if irt.is_finished():
        results = irt.get_results()
        return jsonify({'finished': True, 'results': results})
    
    # Get next question
    next_q = irt.get_next_question()
    return jsonify({
        'finished': False,
        'theta': irt.theta,
        'se': irt.se,
        'next_question': next_q
    })

@app.route('/resultats')
def resultats():
    irt_data = session.get('irt_engine')
    if not irt_data:
        return redirect(url_for('identification'))
    
    irt = IRTEngine.from_dict(irt_data, QUESTIONS_PATH)
    results = irt.get_results()
    
    candidat = session.get('candidat', {})
    
    test_data = {
        'id': f"TEST-{datetime.now().strftime('%Y%m%d-%H%M%S')}",
        'candidat': {
            'nom': candidat.get('nom', ''),
            'prenom': candidat.get('prenom', ''),
            'email': candidat.get('email', ''),
            'objectifs': candidat.get('objectifs', '')
        },
        'formation': candidat.get('formation', 'excel'),
        'niveau': candidat.get('niveau', 'debutant'),
        'type': 'testPositionnement',
        'type_test': 'Questionnaire IRT',
        'reponses': [{'questionId': qid, 'reponse': ans.get('answer', '')} for qid, ans in irt.answers.items()],
        'theta': results.get('theta', 0),
        'level': results.get('level', 'n1'),
        'level_name': results.get('level_name', ''),
        'timestamp': datetime.now().isoformat()
    }
    
    tests_file = os.path.join(BASE_DIR, 'tests_soumis.json')
    tests = []
    if os.path.exists(tests_file):
        with open(tests_file, 'r', encoding='utf-8') as f:
            tests = json.load(f)
    tests.append(test_data)
    with open(tests_file, 'w', encoding='utf-8') as f:
        json.dump(tests, f, ensure_ascii=False, indent=2)
    
    ch = getattr(irt, 'correct_history', [])
    correct_count = sum(1 for c in ch if c is True)
    wrong_count = sum(1 for c in ch if c is False)
    
    return render_template('resultats.html', 
                        results=results, 
                        candidat=candidat,
                        theta_history=irt.theta_history,
                        correct_history=ch,
                        correct_count=correct_count,
                        wrong_count=wrong_count,
                        debug_mode=app.debug)

@app.route('/api/niveaux/<formation_id>')
def api_niveaux(formation_id):
    niveaux = []
    db = load_json('database.json')
    if db and 'formations' in db:
        for f in db['formations']:
            if f['id'] == formation_id:
                for n in f.get('niveaux', []):
                    niveaux.append({'id': n['id'], 'nom': n['nom'], 'niveau_tosa': n.get('niveau_tosa', '')})
    return jsonify(niveaux)

@app.route('/confirmation')
def confirmation():
    return render_template('confirmation.html')

@app.route('/auto-positionnement')
def auto_positionnement():
    last_data = session.get('last_auto_data', {})
    return render_template('auto_positionnement.html', 
                         formations=get_formations(),
                         last_data=last_data)

@app.route('/soumettre', methods=['POST'])
def soumettre():
    data = request.get_json()
    test_data = {
        'id': f"TEST-{datetime.now().strftime('%Y%m%d-%H%M%S')}",
        'candidat': data.get('candidat', {}),
        'formation': data.get('formation', ''),
        'niveau': data.get('niveau', ''),
        'type': data.get('type', 'autoPositionnement'),
        'type_test': 'Auto-Positionnement',
        'reponses': data.get('reponses', []),
        'timestamp': datetime.now().isoformat()
    }
    
    tests_file = os.path.join(BASE_DIR, 'tests_soumis.json')
    tests = []
    if os.path.exists(tests_file):
        with open(tests_file, 'r', encoding='utf-8') as f:
            tests = json.load(f)
    tests.append(test_data)
    with open(tests_file, 'w', encoding='utf-8') as f:
        json.dump(tests, f, ensure_ascii=False, indent=2)
    
    return jsonify({'success': True})

@app.route('/resultats-auto')
def resultats_auto():
    program = session.get('auto_program')
    if not program:
        return redirect(url_for('auto_positionnement'))
    return render_template('resultats_auto.html', **program)

@app.route('/api/submit-auto', methods=['POST'])
def submit_auto():
    data = request.get_json()
    
    # Save for reflexivity
    session['last_auto_data'] = data
    
    # Generate structured JSON report
    report = build_auto_rapport(data)
    
    session['auto_program'] = report
    return jsonify({'redirect': url_for('resultats_auto')})

@app.route('/api/clear-auto-session', methods=['POST'])
def clear_auto_session():
    session.pop('last_auto_data', None)
    return jsonify({'success': True})

@app.route('/api/auto-questions/<formation_id>/<niveau_id>')
def api_auto_questions(formation_id, niveau_id):
    db = load_json('database.json')
    if db and 'formations' in db:
        for f in db['formations']:
            if f['id'] == formation_id:
                # Support multiple JSON structures for auto-positioning
                pos = f.get('positionnements', {})
                auto = pos.get('autoPositionnement')
                if not auto:
                    auto = f.get('questionnaires_auto_positionnement', {})
                
                # Construction dynamique de la map des domaines et des intitulés des compétences
                domaines_map = {}
                comp_intitles = {}
                for n in f.get('niveaux', []):
                    for d in n.get('domaines', []):
                        for comp in d.get('competences', []):
                            comp_code = comp.get('code', '')
                            comp_intitles[comp_code] = comp.get('nom', '')
                            c_parts = comp_code.split('-')
                            if len(c_parts) > 2:
                                domaines_map[c_parts[2]] = d['nom']
                
                for niv in auto.get('niveaux', []):
                    if niv['id'] == niveau_id:
                        # Support both 'competences' (Excel) and 'questions' (Word/PPT/Outlook) structures
                        raw_competences = niv.get('competences', [])
                        if not raw_competences:
                            questions = niv.get('questions', [])
                            raw_competences = []
                            for q in questions:
                                target_codes = q.get('competencesCibles', [])
                                if target_codes:
                                    # Pick the first target competence for grouping
                                    code = target_codes[0]
                                    raw_competences.append({
                                        'id': q['id'],
                                        'code': code,
                                        'nom': comp_intitles.get(code, code)
                                    })
                        
                        grouped = {}
                        for c in raw_competences:
                            parts = c['code'].split('-')
                            dom_code = parts[2] if len(parts) > 2 else 'AUTRE'
                            dom_name = domaines_map.get(dom_code, dom_code)
                            if dom_name not in grouped:
                                grouped[dom_name] = []
                            grouped[dom_name].append(c)
                        return jsonify(grouped)
    return jsonify({})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)