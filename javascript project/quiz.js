const questions = [
  {
    question: "What is the capital of France?",
    choices: ["Paris", "London", "Rome", "Madrid"],
    answer: "Paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    choices: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: "Mars"
  },
  {
    question: "Who wrote 'Hamlet'?",
    choices: ["Shakespeare", "Dickens", "Austen", "Orwell"],
    answer: "Shakespeare"
  },
  {
    question: "Which element has the chemical symbol 'O'?",
    choices: ["Oxygen", "Gold", "Iron", "Osmium"],
    answer: "Oxygen"
  },
  {
    question: "who is priya?",
    choices : ["student","lecturer","docter","lawyer"],
    answer : "student"
  },
  {
    question : "who is nithin m ?",
    choices : ["ಕಳ್ಳ","malla","sulla","papa"],
    answer : "ಕಳ್ಳ"
  }
];

let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const nextBtn = document.getElementById("next-btn");
const resultContainer = document.getElementById("result");
const scoreEl = document.getElementById("score");

function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionEl.textContent = currentQuestion.question;
  choicesEl.innerHTML = "";

  currentQuestion.choices.forEach(choice => {
    const li = document.createElement("li");
    li.textContent = choice;
    li.onclick = () => selectAnswer(li, currentQuestion.answer);
    choicesEl.appendChild(li);
  });
}

function selectAnswer(selected, correctAnswer) {
  const isCorrect = selected.textContent === correctAnswer;
  if (isCorrect) {
    selected.style.backgroundColor = "#90ee90"; // green
    score++;
  } else {
    selected.style.backgroundColor = "#f08080"; // red
  }

  Array.from(choicesEl.children).forEach(li => {
    li.onclick = null;
    if (li.textContent === correctAnswer) {
      li.style.fontWeight = "bold";
    }
  });

  nextBtn.style.display = "inline-block";
}

nextBtn.onclick = () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
    nextBtn.style.display = "none";
  } else {
    showResult();
  }
};

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  resultContainer.classList.remove("hidden");
  scoreEl.textContent = `${score} / ${questions.length}`;
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  document.getElementById("quiz").classList.remove("hidden");
  resultContainer.classList.add("hidden");
  nextBtn.style.display = "none";
  showQuestion();
}

// Initialize
showQuestion();
nextBtn.style.display = "none";
