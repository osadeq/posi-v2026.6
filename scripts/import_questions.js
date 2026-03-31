const fs = require('fs');
const path = require('path');
const xml2js = require('xml2js');

const ROOT_DIR = path.join(__dirname, '..');
const XML_FILE = path.join(ROOT_DIR, 'db/sources/Référentiels/Banque-Questions-Bureautique-20260331-1025.xml');
const OUTPUT_DIR = path.join(ROOT_DIR, 'db/questions');
const IMAGES_DIR = path.join(ROOT_DIR, 'images/bq');

const SOFTWARE = {
  WORD: { prefix: 'WORD', levelPattern: /N(\d+)/ },
  POWERPOINT: { prefix: 'POWERPOINT', levelPattern: /N(\d+)/ },
  OUTLOOK: { prefix: 'OUTLOOK', levelPattern: /N(\d+)/ }
};

function getDifficulty(level) {
  const lvl = parseInt(level);
  const difficulties = { 1: 35, 2: 65 }; // N1=35, N2=65 (2-level system)
  return difficulties[lvl] || 40;
}

function extractSoftwareAndLevel(questionName) {
  // POWERPOINT: PPT-Q01-Q19 = N1 (débutant), PPT-Q20 = N2 (avancé)
  if (questionName.startsWith('PPT-')) {
    const match = questionName.match(/PPT-Q(\d+)/);
    if (match) {
      const num = parseInt(match[1]);
      let level = 1; // N1 - Beginner
      if (num >= 20) level = 2; // N2 - Advanced
      return { software: 'POWERPOINT', level };
    }
  }
  
  // OUTLOOK: OUTLOOK-N1-xxx = N1, OUTLOOK-N2-xxx = N2
  if (questionName.startsWith('OUTLOOK-')) {
    const match = questionName.match(/OUTLOOK-N(\d+)/);
    if (match) {
      return { software: 'OUTLOOK', level: parseInt(match[1]) };
    }
  }
  
  for (const [software, config] of Object.entries(SOFTWARE)) {
    if (questionName.includes(config.prefix)) {
      const match = questionName.match(config.levelPattern);
      if (match) {
        return { software, level: parseInt(match[1]) };
      }
    }
  }
  return null;
}

function cleanHtml(text) {
  return text
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#\d+;/g, '')
    .trim();
}

function extractImageBase64(answerText) {
  const match = answerText.match(/data:image\/(\w+);base64,([^<]+)/);
  if (match) {
    return { type: match[1], data: match[2] };
  }
  const pluginMatch = answerText.match(/@@PLUGINFILE@@\/([^.]+)\.(\w+)/);
  if (pluginMatch) {
    return { type: pluginMatch[2], name: pluginMatch[1] };
  }
  return null;
}

async function parseXml() {
  console.log('Reading XML file...');
  const xmlContent = fs.readFileSync(XML_FILE, 'utf-8');
  
  const parser = new xml2js.Parser({ trim: true });
  const result = await parser.parseStringPromise(xmlContent);
  
  const questions = result.quiz.question;
  let currentCategory = null;
  const softwareQuestions = {
    WORD: { n1: [], n2: [], n3: [] },
    POWERPOINT: { n1: [], n2: [] },  // Only 2 levels: beginner + advanced
    OUTLOOK: { n1: [], n2: [] }     // Only 2 levels: beginner + advanced
  };
  
  console.log('Processing questions...');
  
  for (const q of questions) {
    if (q['$'].type === 'category') {
      const categoryText = q.category[0].text[0];
      if (categoryText.includes('Banque-Questions-WORD')) {
        currentCategory = 'WORD';
      } else if (categoryText.includes('Banque-Questions-POWERPOINT')) {
        currentCategory = 'POWERPOINT';
      } else if (categoryText.includes('Banque-Questions-OUTLOOK')) {
        currentCategory = 'OUTLOOK';
      } else {
        currentCategory = null;
      }
      continue;
    }
    
    if (!currentCategory || q['$'].type !== 'multichoice') continue;
    
    const name = q.name[0].text[0];
    
    // Handle POWERPOINT questions that don't have POWERPOINT in name
    let info = extractSoftwareAndLevel(name);
    if (!info && currentCategory === 'POWERPOINT') {
      const match = name.match(/PPT-Q(\d+)/);
      if (match) {
        const num = parseInt(match[1]);
        let level = 1; // N1 - Beginner
        if (num >= 20) level = 2; // N2 - Advanced
        info = { software: 'POWERPOINT', level };
      }
    }
    
    if (!info || !softwareQuestions[info.software]) continue;
    
    const questionText = cleanHtml(q.questiontext[0].text[0]);
    if (!questionText || questionText.length < 5) continue;
    
    const answers = q.answer;
    const reponses = {};
    let reponseCorrecte = null;
    
    for (let i = 0; i < answers.length; i++) {
      const answer = answers[i];
      const letter = String.fromCharCode(65 + i);
      const text = cleanHtml(answer.text[0]);
      const fraction = parseFloat(answer.$.fraction);
      
      reponses[letter] = `<p>${text}</p>`;
      
      if (fraction === 100) {
        reponseCorrecte = letter;
      }
    }
    
    if (!reponseCorrecte || Object.keys(reponses).length < 2) continue;
    
    const levelKey = 'n' + info.level;
    if (!softwareQuestions[info.software]) {
      console.log(`  ERROR: Unknown software ${info.software}`);
      continue;
    }
    if (!softwareQuestions[info.software][levelKey]) {
      console.log(`  ERROR: Unknown level ${levelKey} for ${info.software}`);
      console.log(`  Available levels: ${Object.keys(softwareQuestions[info.software])}`);
      continue;
    }
    console.log(`  ${info.software} - ${info.level}: ${questionText.substring(0, 50)}...`);
    
    const questionObj = {
      question: `<p>${questionText}</p>`,
      reponses,
      reponseCorrecte,
      feedbackPedagogique: q.correctfeedback?.[0]?.text?.[0] 
        ? cleanHtml(q.correctfeedback[0].text[0])
        : 'Votre réponse est correcte.',
      competencesCibles: [],
      difficulty: getDifficulty(info.level),
      discrimination: 1.2,
      guessing: 0.25
    };
    
    softwareQuestions[info.software][levelKey].push(questionObj);
  }
  
  return softwareQuestions;
}

function saveQuestions(questions) {
  console.log('Saving questions to JSON files...');
  
  for (const [software, levels] of Object.entries(questions)) {
    const softwareDir = path.join(OUTPUT_DIR, software);
    
    if (!fs.existsSync(softwareDir)) {
      fs.mkdirSync(softwareDir, { recursive: true });
    }
    
    let questionCounter = {};
    for (const [level, qs] of Object.entries(levels)) {
      questionCounter[level] = 1;
      
      for (const q of qs) {
        const num = String(questionCounter[level]).padStart(2, '0');
        const filename = `${software}-${level.toUpperCase()}-BQ-${num}.json`;
        const filepath = path.join(softwareDir, filename);
        
        fs.writeFileSync(filepath, JSON.stringify(q, null, 2));
        console.log(`  Created: ${filename}`);
        questionCounter[level]++;
      }
    }
  }
}

async function main() {
  try {
    if (!fs.existsSync(IMAGES_DIR)) {
      fs.mkdirSync(IMAGES_DIR, { recursive: true });
    }
    
    const questions = await parseXml();
    
    console.log('\nQuestions found:');
    for (const [software, levels] of Object.entries(questions)) {
      let total = 0;
      for (const qs of Object.values(levels)) {
        total += qs.length;
      }
      console.log(`  ${software}: ${total} questions`);
    }
    
    saveQuestions(questions);
    
    console.log('\nDone!');
  } catch (error) {
    console.error('Error:', error);
  }
}

main();
