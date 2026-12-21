
const questions = [
    {
        q: "4.5 × 0.3",
        a: "1.35",
        options: ["1.35", "13.5", "0.135", "1.05"]
    },
    {
        q: "1.4 × 6.5",
        a: "9.1",
        options: ["8.1", "9.1", "91", "0.91"]
    },
    {
        q: "9.3 × 2.7",
        a: "25.11",
        options: ["24.11", "2.511", "25.11", "251.1"]
    },
    {
        q: "4.6 × 3.5",
        a: "16.1",
        options: ["16.1", "15.1", "1.61", "161"]
    },
    {
        q: "6.4 ÷ 0.8",
        a: "8",
        options: ["0.8", "8", "80", "7"]
    },
    {
        q: "7.5 ÷ 2.5",
        a: "3",
        options: ["2.5", "30", "3", "0.3"]
    },
    {
        q: "9.6 ÷ 1.2",
        a: "8",
        options: ["8", "6", "0.8", "80"]
    },
    {
        q: "5.4 ÷ 0.6",
        a: "9",
        options: ["6", "0.9", "90", "9"]
    }
];

let current = 0;
let score = 0;
let answered = false;

const welcome = document.getElementById("welcome");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

function show(section) {
    welcome.classList.add("hidden");
    quiz.classList.add("hidden");
    result.classList.add("hidden");
    section.classList.remove("hidden");
}

document.getElementById("startBtn").onclick = () => {
    current = 0;
    score = 0;
    show(quiz);
    renderQuestion();
};

function renderQuestion() {
    answered = false;

    const question = questions[current];

    document.getElementById("questionText").textContent = question.q;

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    document.getElementById("feedback").textContent = "";

    const next = document.getElementById("nextBtn");
    next.classList.add("hidden");

    [...question.options]
        .sort(() => Math.random() - 0.5)
        .forEach(option => {

            const btn = document.createElement("button");
            btn.textContent = option;

            btn.onclick = () => checkAnswer(btn, option);

            answers.appendChild(btn);
        });
}

function checkAnswer(selected, answer) {
    if (answered) return;

    answered = true;

    const correct = questions[current].a;
    const buttons = document.querySelectorAll("#answers button");

    buttons.forEach(btn => {
        btn.disabled = true;

        if (btn.textContent === correct) {
            btn.classList.add("correct");
        }
    });

    if (answer === correct) {
        score++;
        selected.classList.add("correct");
        document.getElementById("feedback").textContent =
            "آفرین! جواب درست است 🌸";
    } else {
        selected.classList.add("wrong");
        document.getElementById("feedback").textContent =
            "اشکالی نداره! جواب درست: " + correct;
    }

    const next = document.getElementById("nextBtn");

    next.textContent =
        current === questions.length - 1
        ? "دیدن نتیجه"
        : "سؤال بعدی";

    next.classList.remove("hidden");
}

document.getElementById("nextBtn").onclick = () => {
    if (!answered) return;

    current++;

    if (current < questions.length) {
        renderQuestion();
    } else {
        showResult();
    }
};

function showResult() {
    document.getElementById("finalScore").textContent = score;
    show(result);
}

document.getElementById("restartBtn").onclick = () => {
    current = 0;
    score = 0;
    show(quiz);
    renderQuestion();
};
