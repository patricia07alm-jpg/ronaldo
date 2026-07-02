// DOM ELEMENTS
const header = document.querySelector('header');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

// Header Scroll Effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Mobile Menu Toggle
if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
    // Basic mobile nav show/hide toggle
    if (navLinks.style.display === 'flex') {
      navLinks.style.display = 'none';
    } else {
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '100%';
      navLinks.style.left = '0';
      navLinks.style.width = '100%';
      navLinks.style.background = 'rgba(9, 9, 11, 0.95)';
      navLinks.style.padding = '2rem';
      navLinks.style.borderBottom = '1px solid var(--color-card-border)';
    }
  });
}

// SQUAD DATA
const players = [
  {
    id: 'cr7',
    name: 'Cristiano Ronaldo',
    number: '7',
    role: 'Forward',
    image: 'p1.png',
    age: 41,
    caps: 212,
    goals: 130,
    club: 'Al Nassr',
    accuracy: '88%',
    bio: 'Widely regarded as one of the greatest football players of all time. Cristiano Ronaldo has captained Portugal since 2008, leading the nation to its first major tournament titles at Euro 2016 and the 2019 UEFA Nations League. A relentless goalscorer and an inspirational icon for the Seleção.'
  },
  {
    id: 'bruno',
    name: 'Bruno Fernandes',
    number: '8',
    role: 'Midfielder',
    image: 'p2.jpg',
    age: 31,
    caps: 71,
    goals: 24,
    club: 'Manchester United',
    accuracy: '92%',
    bio: 'The creative heartbeat of Portugal’s midfield. Known for his vision, precision passing, and clinical set-pieces, Bruno Fernandes is a vital playmaker who consistently delivers crucial assists and decisive goals on the international stage.'
  },
  {
    id: 'bernardo',
    name: 'Bernardo Silva',
    number: '10',
    role: 'Midfielder',
    image: 'p3.jpg',
    age: 31,
    caps: 93,
    goals: 12,
    club: 'Manchester City',
    accuracy: '94%',
    bio: 'A master of ball retention, agility, and tactical intelligence. Bernardo Silva excels at finding space in tight areas, dictating the tempo of the match, and pressing opponents high up the pitch.'
  },
  {
    id: 'ruben',
    name: 'Rúben Dias',
    number: '4',
    role: 'Defender',
    image: 'p4.jpg',
    age: 29,
    caps: 62,
    goals: 3,
    club: 'Manchester City',
    accuracy: '95%',
    bio: 'The defensive pillar and voice of leadership in the Portuguese backline. Combining physical dominance with elite reading of the game, Dias organizes the defense and provides stability under pressure.'
  }
];

// RENDER SQUAD
const squadGrid = document.querySelector('.squad-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderSquad(filteredRole = 'All') {
  if (!squadGrid) return;
  squadGrid.innerHTML = '';
  
  const filteredPlayers = filteredRole === 'All' 
    ? players 
    : players.filter(p => p.role === filteredRole);
    
  filteredPlayers.forEach(player => {
    const card = document.createElement('div');
    card.className = 'player-card';
    card.setAttribute('data-id', player.id);
    card.innerHTML = `
      <div class="player-number">${player.number}</div>
      <div class="player-img-wrapper">
        <img src="${player.image}" alt="${player.name}" class="player-img" onerror="this.src='https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80'">
      </div>
      <div class="player-info">
        <div class="player-role">${player.role}</div>
        <h3 class="player-name">${player.name}</h3>
        <div class="player-stats">
          <div class="stat-item">
            <div class="stat-val">${player.goals}</div>
            <div class="stat-lbl">${player.role === 'Defender' ? 'Tackles' : 'Goals'}</div>
          </div>
          <div class="stat-item">
            <div class="stat-val">${player.caps}</div>
            <div class="stat-lbl">Caps</div>
          </div>
          <div class="stat-item">
            <div class="stat-val">${player.accuracy}</div>
            <div class="stat-lbl">Pass Accuracy</div>
          </div>
        </div>
      </div>
    `;
    
    // Add Click listener for Modal
    card.addEventListener('click', () => openPlayerModal(player));
    
    squadGrid.appendChild(card);
  });
}

// Filter Event Listeners
filterBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderSquad(btn.getAttribute('data-filter'));
  });
});

// INITIAL RENDER
renderSquad();

// PLAYER MODAL INTERACTIVITY
const modal = document.getElementById('playerModal');
const modalBody = document.querySelector('.modal-body');
const modalClose = document.querySelector('.modal-close');

function openPlayerModal(player) {
  if (!modal || !modalBody) return;
  
  modalBody.innerHTML = `
    <div class="modal-player-img-wrapper">
      <img src="${player.image}" alt="${player.name}" class="modal-player-img" onerror="this.src='https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80'">
    </div>
    <div class="modal-details">
      <h3>${player.name}</h3>
      <div class="modal-player-role">#${player.number} | ${player.role}</div>
      <div class="modal-grid-stats">
        <div class="modal-stat-box">
          <div class="modal-stat-label">Current Club</div>
          <div class="modal-stat-value">${player.club}</div>
        </div>
        <div class="modal-stat-box">
          <div class="modal-stat-label">Age</div>
          <div class="modal-stat-value">${player.age} Years</div>
        </div>
        <div class="modal-stat-box">
          <div class="modal-stat-label">International Caps</div>
          <div class="modal-stat-value">${player.caps}</div>
        </div>
        <div class="modal-stat-box">
          <div class="modal-stat-label">Pass Accuracy</div>
          <div class="modal-stat-value">${player.accuracy}</div>
        </div>
      </div>
      <p class="modal-player-bio">${player.bio}</p>
    </div>
  `;
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden'; // Disable scroll behind modal
}

if (modalClose) {
  modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  });
}

// Close modal on click outside content
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

// MATCHES INTERACTIVITY
const matchTabs = document.querySelectorAll('.tab-btn');
const matchCards = document.querySelectorAll('.match-card');

matchTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    matchTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    const filter = tab.getAttribute('data-tab');
    
    matchCards.forEach(card => {
      const status = card.getAttribute('data-status');
      if (filter === 'all') {
        card.style.display = 'grid';
      } else if (filter === 'upcoming' && status === 'upcoming') {
        card.style.display = 'grid';
      } else if (filter === 'results' && status === 'completed') {
        card.style.display = 'grid';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// TRIVIA QUIZ DATA & LOGIC
const quizData = [
  {
    question: "Who is Portugal's all-time leading goal scorer?",
    options: ["Eusébio", "Luís Figo", "Cristiano Ronaldo", "Pauleta"],
    correct: 2,
    feedback: "Cristiano Ronaldo is the all-time top scorer for Portugal (and in international football history) with over 130 goals!"
  },
  {
    question: "Against which nation did Portugal win the Euro 2016 final?",
    options: ["Germany", "France", "Spain", "England"],
    correct: 1,
    feedback: "Portugal defeated tournament hosts France 1-0 in extra time thanks to a legendary goal by Eder."
  },
  {
    question: "Who was the manager when Portugal won their first major international trophy in 2016?",
    options: ["Fernando Santos", "Luiz Felipe Scolari", "Paulo Bento", "Roberto Martínez"],
    correct: 0,
    feedback: "Fernando Santos managed Portugal from 2014 to 2022, securing the historic Euro 2016 and 2019 Nations League titles."
  },
  {
    question: "Which Portuguese legend won the Ballon d'Or in 1965?",
    options: ["Cristiano Ronaldo", "Luís Figo", "Eusébio", "Deco"],
    correct: 2,
    feedback: "Eusébio (the 'Black Panther') won the Ballon d'Or in 1965 after leading Benfica to domestic and European success."
  }
];

let currentQuestionIndex = 0;
let score = 0;

const startQuizBtn = document.getElementById('startQuizBtn');
const quizIntro = document.querySelector('.quiz-intro');
const quizContainer = document.querySelector('.quiz-container');
const quizQuestionText = document.querySelector('.quiz-question');
const quizOptionsWrapper = document.querySelector('.quiz-options');
const quizFeedbackText = document.querySelector('.quiz-feedback');
const quizProgressText = document.querySelector('.quiz-progress');

if (startQuizBtn) {
  startQuizBtn.addEventListener('click', startQuiz);
}

function startQuiz() {
  quizIntro.style.display = 'none';
  quizContainer.style.display = 'block';
  currentQuestionIndex = 0;
  score = 0;
  loadQuestion();
}

function loadQuestion() {
  const currentQuestion = quizData[currentQuestionIndex];
  quizQuestionText.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;
  quizFeedbackText.textContent = '';
  quizFeedbackText.style.color = '';
  quizOptionsWrapper.innerHTML = '';
  
  currentQuestion.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = option;
    btn.addEventListener('click', () => selectOption(index, btn));
    quizOptionsWrapper.appendChild(btn);
  });
  
  quizProgressText.innerHTML = `
    <span>Question ${currentQuestionIndex + 1} of ${quizData.length}</span>
    <span>Score: ${score}</span>
  `;
}

function selectOption(selectedIndex, selectedBtn) {
  const currentQuestion = quizData[currentQuestionIndex];
  const options = quizOptionsWrapper.querySelectorAll('.quiz-option');
  
  // Disable all options once answered
  options.forEach(opt => opt.disabled = true);
  
  if (selectedIndex === currentQuestion.correct) {
    selectedBtn.classList.add('correct');
    score++;
    quizFeedbackText.textContent = `Correct! ${currentQuestion.feedback}`;
    quizFeedbackText.style.color = '#86efac';
  } else {
    selectedBtn.classList.add('incorrect');
    options[currentQuestion.correct].classList.add('correct');
    quizFeedbackText.textContent = `Incorrect. ${currentQuestion.feedback}`;
    quizFeedbackText.style.color = '#fca5a5';
  }
  
  // Wait 3.5 seconds and load next question or show results
  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
      loadQuestion();
    } else {
      showQuizResults();
    }
  }, 4000);
}

function showQuizResults() {
  quizQuestionText.textContent = "Quiz Complete!";
  quizOptionsWrapper.innerHTML = `
    <div style="font-size: 3rem; margin-bottom: 1.5rem; filter: drop-shadow(0 0 15px var(--color-accent));">🏆</div>
    <p style="font-size: 1.25rem; font-weight: 600; margin-bottom: 2rem;">
      You scored <span class="text-gold" style="font-size: 1.75rem;">${score}</span> out of <span style="font-size: 1.5rem;">${quizData.length}</span>!
    </p>
  `;
  quizFeedbackText.textContent = score === quizData.length 
    ? "Perfect! You are a true Seleção Superfan! 🇵🇹"
    : score >= 2 
    ? "Great job! You know your Portuguese football history. 🇵🇹"
    : "Keep learning! The Seleção history is rich and beautiful. 🇵🇹";
  quizFeedbackText.style.color = 'var(--color-accent)';
  
  quizProgressText.innerHTML = '';
  
  const restartBtn = document.createElement('button');
  restartBtn.className = 'btn btn-secondary';
  restartBtn.style.marginTop = '1rem';
  restartBtn.textContent = 'Play Again';
  restartBtn.addEventListener('click', () => {
    startQuiz();
  });
  quizOptionsWrapper.appendChild(restartBtn);
}
