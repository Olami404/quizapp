const questions = [
  {
    q: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi apparatus"],
    answer: 2,
  },
  {
    q: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Ag", "Au"],
    answer: 3,
  },
  {
    q: "How many bones are in the adult human body?",
    options: ["206", "186", "215", "230"],
    answer: 0,
  },
  {
    q: "What planet is known as the coldest Planet?",
    options: ["Uranus", "Jupiter", "Neptune", "Saturn"],
    answer: 2,
  },
  {
    q: "What is the largest organ in the human body?",
    options: ["Liver", "Skin", "Heart", "Lungs"],
    answer: 1,
  },
  {
    q: "Which gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Hydrogen", "Carbon dioxide"],
    answer: 3,
  },
  {
    q: "What is the most abundant gas in Earth's atmosphere?",
    options: ["Oxygen", "Argon", "Nitrogen", "Carbon dioxide"],
    answer: 2,
  },
  {
    q: "What force keeps planets in orbit around the Sun?",
    options: ["Magnetism", "Gravity", "Nuclear force", "Friction"],
    answer: 1,
  },
];

let current = 0;
let score = 0;
let answers = [];
let selected = false;
let timerInterval = null;
let timeLeft = 15;

// Elements
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const factBox = document.getElementById("fact-box");
const factText = document.getElementById("fact-text");
const nextWrap = document.getElementById("next-wrap");
const nextBtn = document.getElementById("next-btn");
const progressLabel = document.getElementById("progress-label");
const progressFill = document.getElementById("progress-fill");
const quizContainer = document.querySelector(".container");
const resultsScreen = document.getElementById("results-screen");
const restartBtn = document.getElementById("restart-btn");
const timerText = document.getElementById("timer-text");
const timerRing = document.getElementById("timer-ring");

const TOTAL_TIME = 15;
const CIRCUMFERENCE = 2 * Math.PI * 20; // radius = 20

function startTimer() {
  clearInterval(timerInterval);
  timeLeft = TOTAL_TIME;
  updateTimerDisplay();

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timeExpired();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

function updateTimerDisplay() {
  timerText.textContent = timeLeft;
  const fraction = timeLeft / TOTAL_TIME;
  timerRing.style.strokeDashoffset = CIRCUMFERENCE * (1 - fraction);

  if (timeLeft > 10) {
    timerRing.style.stroke = "#22c97a";
    timerText.style.color = "#22c97a";
  } else if (timeLeft > 5) {
    timerRing.style.stroke = "#f0c040";
    timerText.style.color = "#f0c040";
  } else {
    timerRing.style.stroke = "#f7516a";
    timerText.style.color = "#f7516a";
  }
}

function timeExpired() {
  if (selected) return;
  selected = true;
  answers.push({ correct: false, timedOut: true });

  const q = questions[current];
  const allBtns = optionsList.querySelectorAll(".option-btn");
  allBtns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer) {
      btn.classList.add("correct");
      btn.querySelector(".opt-letter").textContent = "✓";
    }
  });

  factText.textContent = "⏰ Time's up! ";
  factBox.classList.remove("hidden");

  // Auto-advance after 2 seconds
  setTimeout(() => {
    current++;
    if (current >= questions.length) showResults();
    else loadQuestion();
  }, 2000);
}

function loadQuestion() {
  selected = false;
  const q = questions[current];

  questionText.textContent = q.q;
  progressLabel.textContent = `${current + 1} / ${questions.length}`;
  progressFill.style.width = `${(current / questions.length) * 100}%`;

  optionsList.innerHTML = "";
  factBox.classList.add("hidden");
  nextWrap.classList.add("hidden");

  const letters = ["A", "B", "C", "D"];
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerHTML = `<span class="opt-letter">${letters[i]}</span> ${opt}`;
    btn.addEventListener("click", () => selectAnswer(i));
    optionsList.appendChild(btn);
  });

  startTimer();
}

function selectAnswer(i) {
  if (selected) return;
  selected = true;
  stopTimer();

  const q = questions[current];
  const isCorrect = i === q.answer;
  if (isCorrect) score++;
  answers.push({ correct: isCorrect });

  const allBtns = optionsList.querySelectorAll(".option-btn");
  allBtns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer) {
      btn.classList.add("correct");
      btn.querySelector(".opt-letter").textContent = "✓";
    } else if (idx === i && !isCorrect) {
      btn.classList.add("wrong");
      btn.querySelector(".opt-letter").textContent = "✗";
    }
  });

  factText.textContent = q.fact;
  factBox.classList.remove("hidden");
  nextWrap.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  current++;
  if (current >= questions.length) showResults();
  else loadQuestion();
});

function showResults() {
  quizContainer.classList.add("hidden");
  resultsScreen.classList.remove("hidden");

  const emoji = score === questions.length ? "🏆" : score >= questions.length * 0.7 ? "🎉" : "📚";
  const title = score === questions.length ? "Perfect!" : score >= questions.length * 0.7 ? "Great job!" : score >= questions.length * 0.5 ? "Not bad!" : "Keep studying!";

  document.getElementById("result-emoji").textContent = emoji;
  document.getElementById("result-title").textContent = title;
  document.getElementById("result-sub").textContent = `You got ${score} out of ${questions.length} correct`;

  // Dots
  const dots = document.getElementById("result-dots");
  dots.innerHTML = "";
  answers.forEach((a, i) => {
    const dot = document.createElement("div");
    dot.className = "dot " + (a.correct ? "dot-correct" : "dot-wrong");
    dot.textContent = i + 1;
    dots.appendChild(dot);
  });
}

restartBtn.addEventListener("click", () => {
  current = 0;
  score = 0;
  answers = [];
  resultsScreen.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  loadQuestion();
});

// Start
loadQuestion();