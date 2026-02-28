const quizData = [
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    answerIndex: 1   
  },
  {
    question: "Capital of India?",
    options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
    answerIndex: 1
  },
  {
    question: "who painted monalisa?",
    options: ["Leonardo da vinci", "picasso", "socrates", "van gogh"],
    answerIndex: 0
  },
  {
    question: "who is the first prime minister?",
    options: ["Jawaharlal Nehru", "Modi", "lal bahadur shastri", "gandhi"],
    answerIndex: 0
  },
  {
    question: "who created REACT?",
    options: ["microsoft", "facebook", "ibm", "googlr"],
    answerIndex: 1
  },
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {
  const current = quizData[currentQuestion];

  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";  

  current.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;

    
    button.addEventListener("click", () => {
      handleAnswer(index);
    });

    optionsEl.appendChild(button);
  });
}

function handleAnswer(selectedIndex) {
  const correctIndex = quizData[currentQuestion].answerIndex;

  if (selectedIndex === correctIndex) {
    score++;
  }

  nextBtn.disabled = false; 
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  questionEl.textContent = "Quiz Finished!";
  optionsEl.innerHTML = "";
  nextBtn.style.display = "none";

  const result = document.createElement("h3");
  result.textContent = `Your Score: ${score} / ${quizData.length}`;
  document.body.appendChild(result);
}

loadQuestion();