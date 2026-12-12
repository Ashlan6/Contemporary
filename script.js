// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});


// QUIZ QUESTIONS

const questions = [

    {
        q: "What does globalization describe?",
        a: [
            "The isolation of countries",
            "Growing connections among countries and people",
            "The end of international trade",
            "A single country's local traditions only"
        ],
        correct: 1,
        why: "Globalization is the growing connection and interdependence of societies."
    },

    {
        q: "In what year was ASEAN established?",
        a: [
            "1945",
            "1955",
            "1967",
            "1989"
        ],
        correct: 2,
        why: "ASEAN was established in 1967 through the Bangkok Declaration."
    },

    {
        q: "What is one possible effect of overseas Filipino migration?",
        a: [
            "Remittances sent to families",
            "The end of cultural exchange",
            "No effect on households",
            "The disappearance of local communities"
        ],
        correct: 0,
        why: "Overseas Filipino workers may send remittances that support their households."
    },

    {
        q: "How many Sustainable Development Goals are there?",
        a: [
            "10",
            "12",
            "15",
            "17"
        ],
        correct: 3,
        why: "The United Nations adopted 17 SDGs as part of the 2030 Agenda."
    },

    {
        q: "Which statement best supports gender equality?",
        a: [
            "Only men should lead workplaces",
            "Everyone should have equal opportunities and protection",
            "Some people should receive less education",
            "Care work should never be shared"
        ],
        correct: 1,
        why: "Gender equality means equal rights, opportunities, participation, and protection."
    }

];


// QUIZ VARIABLES

let current = 0;
let score = 0;
let selected = false;


// GET HTML ELEMENTS

const qText = document.getElementById("questionText");
const answers = document.getElementById("answers");
const progress = document.getElementById("quizProgress");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");


// DISPLAY QUESTION

function renderQuestion() {

    selected = false;

    const q = questions[current];

    progress.textContent =
        `QUESTION ${current + 1} OF ${questions.length}`;

    qText.textContent = q.q;

    feedback.textContent = "Choose the best answer.";

    nextBtn.disabled = true;

    nextBtn.textContent =
        current === questions.length - 1
            ? "See my score →"
            : "Next question →";

    answers.innerHTML = "";

    q.a.forEach((choice, index) => {

        const button = document.createElement("button");

        button.className = "answer";
        button.textContent = choice;

        button.addEventListener("click", () => {
            chooseAnswer(index, button);
        });

        answers.appendChild(button);

    });

}


// CHECK ANSWER

function chooseAnswer(index, button) {

    if (selected) return;

    selected = true;

    const q = questions[current];

    const all = [...answers.children];

    all.forEach((item, i) => {

        item.disabled = true;

        if (i === q.correct) {
            item.classList.add("correct");
        }

    });

    if (index === q.correct) {

        score++;

        feedback.textContent = "Correct! " + q.why;

    } else {

        button.classList.add("wrong");

        feedback.textContent = "Not quite. " + q.why;

    }

    nextBtn.disabled = false;

}


// NEXT QUESTION

nextBtn.addEventListener("click", () => {

    if (!selected) return;

    if (current < questions.length - 1) {

        current++;

        renderQuestion();

    } else {

        showResults();

    }

});


// SHOW FINAL SCORE

function showResults() {

    progress.textContent = "QUIZ COMPLETED";

    qText.textContent =
        `You scored ${score} out of ${questions.length}!`;

    answers.innerHTML = "";

    feedback.textContent =
        score === questions.length
            ? "Excellent work! You got everything right."
            : "Good effort! Review the sections and try again.";

    nextBtn.textContent = "Try again ↻";

    nextBtn.disabled = false;

    nextBtn.onclick = () => {

        current = 0;
        score = 0;

        nextBtn.onclick = null;

        renderQuestion();

    };

}


// START QUIZ

renderQuestion();