// Game state
let score = 0;
let selectedQuestion = null;
let answeredQuestions = new Set();
let gameQuestions = {};
let showFinalScore = false;

// Categories configuration
const CATEGORIES = [
  { id: 'virtualization', name: 'Virtualization', className: 'category-virtualization' },
  { id: 'networking', name: 'Networking Basics', className: 'category-networking' },
  { id: 'protocols', name: 'Protocols & Addresses', className: 'category-protocols' },
  { id: 'socialeng', name: 'Social Engineering', className: 'category-socialeng' },
  { id: 'passwords', name: 'Passwords & Auth', className: 'category-passwords' }
];

// Utility function to shuffle array
function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

// Shuffle answers for a question
function shuffleAnswers(question) {
  const answers = [...question.a];
  const correctAnswer = answers[question.correct];

  // Shuffle the answers array
  const shuffled = shuffleArray(answers);

  // Find the new index of the correct answer
  const newCorrectIndex = shuffled.indexOf(correctAnswer);

  return {
    ...question,
    a: shuffled,
    correct: newCorrectIndex
  };
}

// Get rank message based on score
function getRankMessage(finalScore) {
  const maxScore = 7500;
  const percentage = (finalScore / maxScore) * 100;

  if (finalScore === maxScore) {
    return {
      rank: "🏆 PERFECT SCORE! 🏆",
      message: "Absolutely incredible! You're a cybersecurity master!",
      color: "gold"
    };
  } else if (percentage >= 90) {
    return {
      rank: "🌟 EXPERT",
      message: "Outstanding work! You really know your stuff!",
      color: "#10b981"
    };
  } else if (percentage >= 75) {
    return {
      rank: "⭐ ADVANCED",
      message: "Great job! You have a strong understanding of cybersecurity!",
      color: "#3b82f6"
    };
  } else if (percentage >= 60) {
    return {
      rank: "✓ PROFICIENT",
      message: "Good work! You're on the right track!",
      color: "#8b5cf6"
    };
  } else if (percentage >= 40) {
    return {
      rank: "📚 DEVELOPING",
      message: "Keep studying! Review the material and try again!",
      color: "#f59e0b"
    };
  } else if (percentage >= 20) {
    return {
      rank: "📖 BEGINNER",
      message: "Don't give up! Spend more time with the study materials!",
      color: "#ef4444"
    };
  } else {
    return {
      rank: "💪 KEEP TRYING",
      message: "Everyone starts somewhere! Review the materials and practice more!",
      color: "#dc2626"
    };
  }
}

// Initialize game
function initializeGame() {
  gameQuestions = {};
  showFinalScore = false;

  Object.keys(QUESTIONS).forEach(category => {
    // Group questions by value
    const byValue = {
      100: [],
      200: [],
      300: [],
      400: [],
      500: []
    };

    // Organize questions by their value
    QUESTIONS[category].forEach(q => {
      byValue[q.value].push(q);
    });

    // Randomly select one question from each value group and shuffle answers
    const selected = [];
    [100, 200, 300, 400, 500].forEach(value => {
      const questionsForValue = byValue[value];
      if (questionsForValue.length > 0) {
        const randomIndex = Math.floor(Math.random() * questionsForValue.length);
        const question = questionsForValue[randomIndex];
        // Shuffle the answers for this question
        selected.push(shuffleAnswers(question));
      }
    });

    gameQuestions[category] = selected;
  });

  answeredQuestions = new Set();
  score = 0;
  selectedQuestion = null;

  render();
}

// Handle question click
function handleQuestionClick(categoryId, index) {
  const questionId = `${categoryId}-${index}`;
  if (!answeredQuestions.has(questionId)) {
    selectedQuestion = { categoryId, index, id: questionId };
    render();
  }
}

// Handle answer selection
function handleAnswer(answerIndex) {
  const question = gameQuestions[selectedQuestion.categoryId][selectedQuestion.index];
  const isCorrect = answerIndex === question.correct;

  if (isCorrect) {
    score += question.value;
  } else {
    score -= question.value;
  }

  answeredQuestions.add(selectedQuestion.id);

  // Show feedback
  renderFeedback(isCorrect, question.value);

  // Check if game is complete
  const totalQuestions = CATEGORIES.length * 5; // 5 categories × 5 questions
  if (answeredQuestions.size === totalQuestions) {
    setTimeout(() => {
      showFinalScore = true;
      selectedQuestion = null;
      render();
    }, 2000);
  } else {
    // Return to board after 2 seconds
    setTimeout(() => {
      selectedQuestion = null;
      render();
    }, 2000);
  }
}

// Render feedback
function renderFeedback(isCorrect, value) {
  const feedbackDiv = document.createElement('div');
  feedbackDiv.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
  feedbackDiv.textContent = isCorrect 
    ? `Correct! +$${value} points` 
    : `Incorrect! -$${value} points`;

  document.querySelector('.question-modal').appendChild(feedbackDiv);

  // Update score display
  const scoreDiv = document.querySelector('.score');
  scoreDiv.textContent = `Score: $${score}`;
  scoreDiv.className = `score ${score >= 0 ? 'positive' : 'negative'}`;
}

// Render final score screen
function renderFinalScore() {
  const rankInfo = getRankMessage(score);

  return `
    <div class="final-score-container">
      <div class="final-score-card">
        <h2 class="final-score-title">Game Complete!</h2>
        <div class="final-score-value">Final Score: $${score}</div>
        <div class="rank-badge" style="color: ${rankInfo.color}; border-color: ${rankInfo.color};">
          ${rankInfo.rank}
        </div>
        <div class="rank-message">${rankInfo.message}</div>
        <div class="score-breakdown">
          <p>Maximum Possible Score: $7,500</p>
          <p>Your Score: $${score}</p>
          <p>Percentage: ${Math.round((score / 7500) * 100)}%</p>
        </div>
        <button class="new-game-btn" onclick="initializeGame()">Play Again</button>
      </div>
    </div>
  `;
}

// Render game board
function renderBoard() {
  return `
    <div class="board">
      ${CATEGORIES.map(category => `
        <div class="category-column">
          <div class="category-header ${category.className}">
            ${category.name}
          </div>
          ${gameQuestions[category.id].map((q, idx) => {
            const questionId = `${category.id}-${idx}`;
            const isAnswered = answeredQuestions.has(questionId);
            return `
              <button 
                class="question-btn ${isAnswered ? 'answered' : 'active'}"
                onclick="handleQuestionClick('${category.id}', ${idx})"
                ${isAnswered ? 'disabled' : ''}
              >
                $${q.value}
              </button>
            `;
          }).join('')}
        </div>
      `).join('')}
    </div>
  `;
}

// Render question modal
function renderQuestionModal() {
  const question = gameQuestions[selectedQuestion.categoryId][selectedQuestion.index];

  return `
    <div class="question-modal">
      <div class="question-value">$${question.value}</div>
      <div class="question-text">${question.q}</div>
      <div class="answers-grid">
        ${question.a.map((answer, idx) => `
          <button 
            class="answer-btn"
            onclick="handleAnswer(${idx})"
          >
            ${answer}
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

// Main render function
function render() {
  const root = document.getElementById('root');

  if (showFinalScore) {
    root.innerHTML = `
      <div class="container">
        <div class="header">
          <h1 class="title">Cybersecurity Jeopardy!</h1>
        </div>
        ${renderFinalScore()}
      </div>
    `;
  } else {
    root.innerHTML = `
      <div class="container">
        <div class="header">
          <h1 class="title">Cybersecurity Jeopardy!</h1>
          <div class="score ${score >= 0 ? 'positive' : 'negative'}">Score: $${score}</div>
          <button class="new-game-btn" onclick="initializeGame()">New Game</button>
          <p class="warning">⚠️ Correct answers add points. Incorrect answers subtract points!</p>
        </div>

        ${selectedQuestion ? renderQuestionModal() : renderBoard()}
      </div>
    `;
  }
}

// Start the game when page loads
window.addEventListener('DOMContentLoaded', () => {
  initializeGame();
});