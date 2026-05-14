const defaultWords = [
  {
    english: 'absorb',
    translation: '吸收、吸引',
    part: '動詞',
    sentence: 'Plants absorb sunlight to make food.',
    root: 'ab- (離開) + sorb (吸取)'
  },
  {
    english: 'analyze',
    translation: '分析',
    part: '動詞',
    sentence: 'She can analyze the problem clearly.',
    root: 'ana- (分開) + lyze (解開)'
  },
  {
    english: 'benefit',
    translation: '利益、好處',
    part: '名詞 / 動詞',
    sentence: 'This program will benefit many students.',
    root: 'bene- (好) + fit (做)'
  },
  {
    english: 'complex',
    translation: '複雜的',
    part: '形容詞',
    sentence: 'The math problem is more complex than it first seemed.',
    root: 'com- (共同) + plex (折疊)'
  },
  {
    english: 'define',
    translation: '定義、解釋',
    part: '動詞',
    sentence: 'Please define the key term in your answer.',
    root: 'de- (加強) + fine (界線)'
  },
  {
    english: 'evaluate',
    translation: '評估、估價',
    part: '動詞',
    sentence: 'Teachers evaluate students by homework and tests.',
    root: 'e- (向外) + value (價值)'
  },
  {
    english: 'impact',
    translation: '影響、衝擊',
    part: '名詞 / 動詞',
    sentence: 'The new rule had a strong impact on school life.',
    root: 'im- (進入) + pact (壓縮)'
  },
  {
    english: 'maintain',
    translation: '維持、保持',
    part: '動詞',
    sentence: 'It is important to maintain a healthy routine.',
    root: 'main-/man- (手) + tain (握住)'
  },
  {
    english: 'reflect',
    translation: '反映、反思',
    part: '動詞',
    sentence: 'Take time to reflect on your study habits.',
    root: 're- (再) + flect (彎曲)'
  },
  {
    english: 'support',
    translation: '支持、支援',
    part: '動詞 / 名詞',
    sentence: 'Friends can support you when you study hard.',
    root: 'sub- (在下) + port (攜帶)'
  }
];

const storageKey = 'flashcardWords';
let words = [];
let currentIndex = 0;
let isFlipped = false;

const flashcard = document.getElementById('flashcard');
const wordText = document.getElementById('wordText');
const translationText = document.getElementById('translationText');
const partText = document.getElementById('partText');
const sentenceText = document.getElementById('sentenceText');
const rootText = document.getElementById('rootText');
const wordCountText = document.getElementById('wordCountText');
const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');
const showStudy = document.getElementById('showStudy');
const showAdmin = document.getElementById('showAdmin');
const studySection = document.getElementById('studySection');
const adminSection = document.getElementById('adminSection');
const wordForm = document.getElementById('wordForm');
const englishInput = document.getElementById('englishInput');
const translationInput = document.getElementById('translationInput');
const partInput = document.getElementById('partInput');
const sentenceInput = document.getElementById('sentenceInput');
const rootInput = document.getElementById('rootInput');
const wordList = document.getElementById('wordList');

function loadWords() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    console.warn('無法讀取本機儲存，使用預設單字清單。');
  }
  return [...defaultWords];
}

function saveWords() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(words));
  } catch (error) {
    console.warn('無法儲存單字清單：', error);
  }
}

function renderFlashcard() {
  const current = words[currentIndex];
  if (!current) {
    wordText.textContent = '尚無單字';
    translationText.textContent = '-';
    partText.textContent = '-';
    sentenceText.textContent = '-';
    rootText.textContent = '-';
    wordCountText.textContent = '0 / 0';
    return;
  }
  wordText.textContent = current.english;
  translationText.textContent = current.translation;
  partText.textContent = current.part;
  sentenceText.textContent = current.sentence;
  rootText.textContent = current.root;
  wordCountText.textContent = `${currentIndex + 1} / ${words.length}`;
  if (isFlipped) {
    flashcard.classList.add('is-flipped');
  } else {
    flashcard.classList.remove('is-flipped');
  }
}

function renderWordList() {
  wordList.innerHTML = words
    .map((word, index) => {
      return `
        <li class="word-item">
          <div>
            <strong>${index + 1}. ${word.english}</strong>
            <span>${word.part}</span>
          </div>
          <p>${word.translation}</p>
        </li>
      `;
    })
    .join('');
}

function updateSection(activeSection) {
  const buttons = [showStudy, showAdmin];
  const sections = [studySection, adminSection];
  buttons.forEach(btn => btn.classList.remove('active'));
  sections.forEach(sec => sec.classList.remove('active'));
  if (activeSection === 'study') {
    showStudy.classList.add('active');
    studySection.classList.add('active');
  } else {
    showAdmin.classList.add('active');
    adminSection.classList.add('active');
  }
}

function goToNext() {
  isFlipped = false;
  currentIndex = (currentIndex + 1) % words.length;
  renderFlashcard();
}

function goToPrev() {
  isFlipped = false;
  currentIndex = (currentIndex - 1 + words.length) % words.length;
  renderFlashcard();
}

function addNewWord(event) {
  event.preventDefault();
  const english = englishInput.value.trim();
  const translation = translationInput.value.trim();
  const part = partInput.value.trim();
  const sentence = sentenceInput.value.trim();
  const root = rootInput.value.trim();

  if (!english || !translation || !part || !sentence || !root) {
    alert('請填寫所有欄位後再新增單字。');
    return;
  }

  words.push({ english, translation, part, sentence, root });
  saveWords();
  renderWordList();
  currentIndex = words.length - 1;
  isFlipped = false;
  renderFlashcard();

  wordForm.reset();
  updateSection('study');
}

flashcard.addEventListener('click', () => {
  isFlipped = !isFlipped;
  flashcard.classList.toggle('is-flipped', isFlipped);
});

flashcard.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    flashcard.click();
  }
});

prevButton.addEventListener('click', goToPrev);
nextButton.addEventListener('click', goToNext);
showStudy.addEventListener('click', () => updateSection('study'));
showAdmin.addEventListener('click', () => updateSection('admin'));
wordForm.addEventListener('submit', addNewWord);

words = loadWords();
renderFlashcard();
renderWordList();
