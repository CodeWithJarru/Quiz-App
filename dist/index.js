// Basic Quiz App in TypeScript for Browser
var _a;
// Sample questions
const questions = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: 2,
    },
    {
        question: "What is the capital of Germany?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: 0,
    },
    {
        question: "Which Islamic Country have Its own Nuclear Power?",
        options: ["Pakistan", "Saudi Arabia", "Qatar", "Kuwait"],
        answer: 0,
    },
    {
        question: "Which Country have powerful Military Rank?",
        options: ["Japan", "U.S", "China", "Pakistan"],
        answer: 1,
    },
    {
        question: "What is the capital of Japan?",
        options: ["Tokyo", "Seoul", "Beijing", "Bangkok"],
        answer: 0,
    },
    {
        question: "Who was the first President of the United States?",
        options: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"],
        answer: 2,
    },
    {
        question: "Which event marked the beginning of World War I?",
        options: ["Russian Revolution", "Assassination of Archduke Franz Ferdinand", "Treaty of Versailles", "Battle of Stalingrad"],
        answer: 1,
    },
    {
        question: "What was the main cause of the Industrial Revolution?",
        options: ["Technological innovations", "French Revolution", "American Independence", "Renaissance"],
        answer: 0,
    },
    {
        question: "Which civilization built the Great Pyramids?",
        options: ["Roman", "Greek", "Egyptian", "Mesopotamian"],
        answer: 2,
    },
    {
        question: "What was the primary goal of the United Nations when it was established in 1945?",
        options: ["Economic development", "Maintain international peace", "Environmental protection", "Cultural exchange"],
        answer: 1,
    }
];
let currentQuestionIndex = 0;
let score = 0;
let timer;
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const timerElement = document.createElement("p");
timerElement.id = "timer";
(_a = optionsElement.parentElement) === null || _a === void 0 ? void 0 : _a.insertBefore(timerElement, optionsElement);
function startTimer(seconds) {
    clearInterval(timer);
    let timeLeft = seconds;
    timerElement.textContent = `Time left: ${timeLeft}s`;
    timer = window.setInterval(() => {
        timeLeft--;
        timerElement.textContent = `Time left: ${timeLeft}s`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            feedbackElement.textContent = "Time's up!";
            nextButton.style.display = "block";
        }
    }, 1000);
}
function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) {
        console.error("Question not found.");
        return;
    }
    questionElement.textContent = currentQuestion.question;
    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextButton.style.display = "none";
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.onclick = () => {
            clearInterval(timer);
            checkAnswer(index);
        };
        optionsElement.appendChild(button);
    });
    startTimer(15); // Start a 15-second timer for each question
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
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    }
    else {
        questionElement.textContent = "Quiz Completed!";
        optionsElement.innerHTML = "";
        feedbackElement.textContent = `Your score: ${score}/${questions.length}`;
        nextButton.style.display = "none";
        timerElement.textContent = "";
    }
}
nextButton.onclick = nextQuestion;
showQuestion();
export {};
//# sourceMappingURL=index.js.map