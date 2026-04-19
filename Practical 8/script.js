// Realistic Questions (Scripting Languages / Web)
const quizData = [
    {
        question: "Which of the following is a client-side scripting language?",
        options: ["Python", "Java", "JavaScript", "C++"],
        answer: 2
    },
    {
        question: "Which HTML tag is used to link JavaScript file?",
        options: ["<script>", "<js>", "<link>", "<style>"],
        answer: 0
    },
    {
        question: "Which method is used to select element by ID in JavaScript?",
        options: ["getElement()", "querySelectorAll()", "getElementById()", "selectById()"],
        answer: 2
    },
    {
        question: "What does CSS stand for?",
        options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
        answer: 2
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["<!-- -->", "//", "/* */", "#"],
        answer: 1
    }
];

let currentQ = 0;
let score = 0;
let timer;
let timeLeft = 10;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");
const timerEl = document.getElementById("timer");
const progressEl = document.getElementById("progress");
const totalEl = document.getElementById("total");

totalEl.innerText = quizData.length;

// Load Question
function loadQuestion() {
    clearInterval(timer);
    timeLeft = 10;
    startTimer();

    const q = quizData[currentQ];
    questionEl.innerText = q.question;
    optionsEl.innerHTML = "";
    feedbackEl.innerText = "";

    progressEl.innerText = currentQ + 1;

    q.options.forEach((opt, index) => {
        const btn = document.createElement("div");
        btn.classList.add("option");
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index);
        optionsEl.appendChild(btn);
    });
}

// Timer
function startTimer() {
    timerEl.innerText = timeLeft;
    timer = setInterval(() => {
        timeLeft--;
        timerEl.innerText = timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            showCorrectAnswer();
            feedbackEl.innerText = "⏰ Time's up! Correct answer shown.";
        }
    }, 1000);
}

// Check Answer
function checkAnswer(selected) {
    clearInterval(timer);

    const correct = quizData[currentQ].answer;
    const options = document.querySelectorAll(".option");

    options.forEach((opt, i) => {
        opt.onclick = null;

        if (i === correct) {
            opt.classList.add("correct"); // highlight correct answer
        }
        if (i === selected && i !== correct) {
            opt.classList.add("wrong"); // highlight wrong selection
        }
    });

    if (selected === correct) {
        feedbackEl.innerText = "✅ Correct Answer!";
        score++;
    } else {
        feedbackEl.innerText = "❌ Wrong Answer!";
    }

    scoreEl.innerText = score;
}

// Show correct answer when time ends
function showCorrectAnswer() {
    const correct = quizData[currentQ].answer;
    const options = document.querySelectorAll(".option");

    options.forEach((opt, i) => {
        opt.onclick = null;
        if (i === correct) {
            opt.classList.add("correct");
        }
    });
}

// Next Question
nextBtn.onclick = () => {
    currentQ++;
    if (currentQ < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
};

// Result
function showResult() {
    questionEl.innerText = "Quiz Completed!";
    optionsEl.innerHTML = "";
    feedbackEl.innerText = `Final Score: ${score}/${quizData.length}`;
    nextBtn.style.display = "none";
}

// Start
loadQuestion();