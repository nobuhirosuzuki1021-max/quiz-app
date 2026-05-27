const questions = [
  {
    question: '日本で最も長い川はどれですか？',
    choices: ['利根川', '信濃川', '木曽川', '阿賀野川'],
    correct: 1,
    explanation: '信濃川は全長367kmで、日本最長の川です。'
  },
  {
    question: '光が真空中を1秒間に進む距離はおよそどのくらいですか？',
    choices: ['約3万km', '約30万km', '約300万km', '約3000万km'],
    correct: 1,
    explanation: '光速は約30万km/秒（正確には約299,792km/秒）です。'
  },
  {
    question: '「モナ・リザ」を描いた芸術家は誰ですか？',
    choices: ['ミケランジェロ', 'ラファエロ', 'レオナルド・ダ・ヴィンチ', 'ボッティチェリ'],
    correct: 2,
    explanation: 'モナ・リザはレオナルド・ダ・ヴィンチが1503〜1519年頃に描いた作品です。'
  },
  {
    question: '元素記号「Au」が表す元素は何ですか？',
    choices: ['銀', 'アルミニウム', '銅', '金'],
    correct: 3,
    explanation: 'Auはラテン語の「Aurum（アウルム）」に由来する金の元素記号です。'
  },
  {
    question: '日本国憲法が施行された年月日はいつですか？',
    choices: ['1945年8月15日', '1946年11月3日', '1947年5月3日', '1952年4月28日'],
    correct: 2,
    explanation: '日本国憲法は1946年11月3日に公布され、1947年5月3日に施行されました。'
  },
  {
    question: '「吾輩は猫である」を書いた作家は誰ですか？',
    choices: ['芥川龍之介', '太宰治', '森鴎外', '夏目漱石'],
    correct: 3,
    explanation: '「吾輩は猫である」は夏目漱石が1905〜1906年に発表した長編小説です。'
  },
  {
    question: '世界で最も面積の大きい国はどこですか？',
    choices: ['カナダ', 'アメリカ', 'ロシア', '中国'],
    correct: 2,
    explanation: 'ロシアの国土面積は約1,710万km²で、世界最大です。日本の約45倍にあたります。'
  },
  {
    question: '成人の人体に含まれる骨の数として最も近いのはどれですか？',
    choices: ['約106本', '約206本', '約306本', '約406本'],
    correct: 1,
    explanation: '成人の骨の数は約206本です。赤ちゃんのころは約300本ありますが、成長とともに癒合して減ります。'
  },
  {
    question: 'オリンピックの五輪マークに使われていない色はどれですか？',
    choices: ['赤', '緑', '紫', '黄'],
    correct: 2,
    explanation: '五輪の5色は青・黄・黒・緑・赤です。紫は含まれていません。'
  },
  {
    question: '地球から最も近い恒星（太陽を除く）はどれですか？',
    choices: ['シリウス', 'ベガ', 'アルタイル', 'プロキシマ・ケンタウリ'],
    correct: 3,
    explanation: 'プロキシマ・ケンタウリはケンタウルス座にある恒星で、地球から約4.2光年の距離にあります。'
  }
];

let currentIndex = 0;
let score = 0;

const startScreen  = document.getElementById('start-screen');
const quizScreen   = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const progressBar    = document.getElementById('progress-bar');
const questionNumber = document.getElementById('question-number');
const questionText   = document.getElementById('question-text');
const choicesEl      = document.getElementById('choices');
const feedbackEl     = document.getElementById('feedback');
const feedbackIcon   = document.getElementById('feedback-icon');
const feedbackText   = document.getElementById('feedback-text');
const nextBtn        = document.getElementById('next-btn');
const scoreText      = document.getElementById('score-text');
const scoreComment   = document.getElementById('score-comment');

document.getElementById('start-btn').addEventListener('click', startQuiz);
document.getElementById('retry-btn').addEventListener('click', startQuiz);
nextBtn.addEventListener('click', goToNext);

function startQuiz() {
  currentIndex = 0;
  score = 0;
  show(quizScreen);
  hide(startScreen);
  hide(resultScreen);
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentIndex];

  progressBar.style.width = `${(currentIndex / questions.length) * 100}%`;
  questionNumber.textContent = `問題 ${currentIndex + 1} / ${questions.length}`;
  questionText.textContent = q.question;

  feedbackEl.className = 'feedback hidden';
  hide(nextBtn);

  choicesEl.innerHTML = '';
  q.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice;
    btn.addEventListener('click', () => selectAnswer(i));
    choicesEl.appendChild(btn);
  });
}

function selectAnswer(selectedIndex) {
  const q = questions[currentIndex];
  const buttons = choicesEl.querySelectorAll('.choice-btn');
  const isCorrect = selectedIndex === q.correct;

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add('correct');
    if (i === selectedIndex && !isCorrect) btn.classList.add('wrong');
  });

  if (isCorrect) {
    score++;
    feedbackEl.className = 'feedback is-correct';
    feedbackIcon.textContent = '⭕';
    feedbackText.textContent = `正解！${q.explanation}`;
  } else {
    feedbackEl.className = 'feedback is-wrong';
    feedbackIcon.textContent = '❌';
    feedbackText.textContent = `不正解。${q.explanation}`;
  }

  const isLast = currentIndex === questions.length - 1;
  nextBtn.textContent = isLast ? '結果を見る' : '次の問題へ →';
  show(nextBtn);
}

function goToNext() {
  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  progressBar.style.width = '100%';
  hide(quizScreen);
  show(resultScreen);

  scoreText.textContent = `${questions.length}問中 ${score}問 正解`;
  scoreComment.textContent = getComment(score, questions.length);
}

function getComment(score, total) {
  if (score === total)  return '満点！素晴らしい知識をお持ちですね！';
  if (score >= total * 0.8) return 'とても優秀です！あと少しで満点でした！';
  if (score >= total * 0.6) return '合格ライン突破！よく頑張りました！';
  if (score >= total * 0.4) return 'もう少し！復習してもう一度挑戦してみましょう。';
  return 'まだまだこれから！繰り返し挑戦して力をつけましょう！';
}

function show(el) { el.classList.remove('hidden'); }
function hide(el) { el.classList.add('hidden'); }
