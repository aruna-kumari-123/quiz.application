const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks and Text Markup Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: 2
    },
    {
        question: "Which is used for web scripting?",
        options: ["Python", "Java", "JavaScript", "C++"],
        answer: 2
    },
    {
        question: "Which HTML tag is used to link JavaScript?",
        options: ["<script>", "<js>", "<javascript>", "<link>"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementsByClassName("option");
const scoreEl = document.getElementById("score");

function loadQuestion() {
    let q = quizData[currentQuestion];
    questionEl.innerText = q.question;

    for (let i = 0; i < optionsEl.length; i++) {
        optionsEl[i].innerText = q.options[i];
        optionsEl[i].disabled = false;
    }
}

function checkAnswer(selected) {
    if (selected === quizData[currentQuestion].answer) {
        score++;
    }

    for (let btn of optionsEl) {
        btn.disabled = true;
    }
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        quizEnd();
    }
}

function quizEnd() {
    questionEl.innerText = "Quiz Completed!";
    document.querySelector(".options").style.display = "none";
    document.getElementById("next-btn").style.display = "none";
    scoreEl.innerText = `Your Score: ${score} / ${quizData.length}`;
}

loadQuestion();