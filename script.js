const questions = [
    {
        question: "1. What does HTML stand for?",
        answers: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "Home Text Markup Language"],
        correct: 0
    },
    {
        question: "2. Which language is used for styling web pages?",
        answers: ["Python", "CSS", "Java", "C++"],
        correct: 1
    },
    {
        question: "3. Which language makes a webpage interactive?",
        answers: ["HTML", "CSS", "JavaScript", "SQL"],
        correct: 2
    },
    {
        question: "4. Which company developed JavaScript?",
        answers: ["Microsoft", "Netscape", "Google", "Apple"],
        correct: 1
    },
    {
        question: "5. What does CSS stand for?",
        answers: ["Creative Style System", "Computer Style Sheet", "Cascading Style Sheets", "Colorful Style Sheets"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timerInterval;

const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");
const timerElement = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    welcomeScreen.classList.add("hide");
    resultScreen.classList.add("hide");
    quizScreen.classList.remove("hide");

    showQuestion();
}

function showQuestion() {
    resetState();

    const current = questions[currentQuestion];
    questionElement.textContent = current.question;

    const progress = (currentQuestion / questions.length) * 100;
    progressBar.style.width = progress + "%";

    current.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer;
        button.classList.add("answer-btn");

        button.addEventListener("click", () => selectAnswer(index));

        answerButtons.appendChild(button);
    });

    startTimer();
}

function startTimer() {
    clearInterval(timerInterval);

    timeLeft = 30;
    timerElement.textContent = "Time left: 30 seconds";

    timerInterval = setInterval(() => {
        timeLeft--;

        timerElement.textContent = "Time left: " + timeLeft + " seconds";

        if (timeLeft <= 0) {
            selectAnswer(-1);
        }
    }, 1000);
}

function resetState() {
    clearInterval(timerInterval);
    nextBtn.classList.add("hide");
    answerButtons.innerHTML = "";
}

function selectAnswer(index) {
    clearInterval(timerInterval);

    const correct = questions[currentQuestion].correct;

    if (index === correct) {
        score++;
    }

    Array.from(answerButtons.children).forEach((button, i) => {
        button.disabled = true;

        if (i === correct) {
            button.style.backgroundColor = "green";
        } else if (i === index) {
            button.style.backgroundColor = "red";
        }
    });

    nextBtn.classList.remove("hide");
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timerInterval);
    progressBar.style.width = "100%";

    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");

    scoreElement.textContent = "Your score: " + score + " / " + questions.length;
}

function restartQuiz() {
    clearInterval(timerInterval);

    progressBar.style.width = "0%";

    resultScreen.classList.add("hide");
    welcomeScreen.classList.remove("hide");
}