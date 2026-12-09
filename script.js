const questions = [
    {
        section: "General Aptitude",
        question: "What is 25% of 200?",
        options: ["25", "40", "50", "75"]
    },
    {
        section: "Reasoning",
        question: "Find the next number: 2, 4, 8, 16, ?",
        options: ["20", "24", "32", "36"]
    },
    {
        section: "Electronics Engineering",
        question: "What is the unit of electrical resistance?",
        options: ["Volt", "Ampere", "Ohm", "Watt"]
    }
];

let currentQuestion = 0;
let answers = {};
let remainingTime = 120 * 60;
let examSubmitted = false;

function loadQuestion() {

    const q = questions[currentQuestion];

    document.getElementById("questionNumber").innerText =
        `Question ${currentQuestion + 1}`;

    document.getElementById("sectionName").innerText =
        q.section;

    document.getElementById("questionText").innerText =
        q.question;

    const options = document.getElementById("options");

    options.innerHTML = "";

    q.options.forEach((option, index) => {

        const label = document.createElement("label");

        label.className = "option";

        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "answer";
        radio.value = index;

        radio.checked = answers[currentQuestion] === index;

        radio.addEventListener("change", () => {
            answers[currentQuestion] = index;
            loadPalette();
        });

        label.appendChild(radio);
        label.append(" " + option);

        options.appendChild(label);
    });

    loadPalette();
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function clearAnswer() {
    delete answers[currentQuestion];
    loadQuestion();
}

function loadPalette() {

    const palette = document.getElementById("questionPalette");

    palette.innerHTML = "";

    questions.forEach((q, index) => {

        const button = document.createElement("button");

        button.innerText = index + 1;

        button.className = "palette-btn";

        if (answers[index] !== undefined) {
            button.classList.add("answered");
        }

        button.onclick = () => {
            currentQuestion = index;
            loadQuestion();
        };

        palette.appendChild(button);
    });
}

function updateTimer() {

    if (examSubmitted) return;

    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    document.getElementById("timer").innerText =
        `${minutes}:${String(seconds).padStart(2, "0")}`;

    if (remainingTime <= 0) {
        submitExam();
        return;
    }

    remainingTime--;
}

function submitExam() {

    if (examSubmitted) return;

    if (!confirm("Are you sure you want to submit the examination?")) {
        return;
    }

    examSubmitted = true;

    clearInterval(timerInterval);

    alert("Your examination has been submitted successfully.");

    document.body.innerHTML =
        "<h1 style='text-align:center;margin-top:100px;'>Examination Submitted</h1>";
}

const timerInterval = setInterval(updateTimer, 1000);

loadQuestion();