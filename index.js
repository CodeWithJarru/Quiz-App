"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Sample questions
const questions = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: 2,
    },
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        answer: 1,
    },
];
let currentQuestionIndex = 0;
let score = 0;
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) {
        console.error("Question not found.");
        return;
    }
    questionElement.textContent = currentQuestion.question;
    optionsElement.innerHTML = "";
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.onclick = () => checkAnswer(index);
        optionsElement.appendChild(button);
    });
}
function checkAnswer(selectedIndex) {
    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) {
        console.error("Question not found.");
        return;
    }
    if (selectedIndex === currentQuestion.answer) {
        feedbackElement.textContent = "Correct!";
        score++;
    }
    else {
        feedbackElement.textContent = `Wrong! The correct answer is ${currentQuestion.options[currentQuestion.answer]}.`;
    }
    nextButton.style.display = "block";
}
function nextQuestion() {
    currentQuestionIndex++;
    feedbackElement.textContent = "";
    nextButton.style.display = "none";
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    }
    else {
        questionElement.textContent = "Quiz Completed!";
        optionsElement.innerHTML = "";
        feedbackElement.textContent = `Your score: ${score}/${questions.length}`;
        nextButton.style.display = "none";
    }
}
nextButton.onclick = nextQuestion;
showQuestion();
//# sourceMappingURL=index.js.map