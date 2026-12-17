
console.log("The Binary Question is ready.");


const decimalValue = document.getElementById("decimalValue");
const binaryValue = document.getElementById("binaryValue");
const currentNumber = document.getElementById("currentNumber");
const counterNote = document.getElementById("counterNote");

const increaseButton = document.getElementById("increaseNumber");
const decreaseButton = document.getElementById("decreaseNumber");

let number = 2;

function updateCounter() {
    decimalValue.textContent = number;
    binaryValue.textContent = number.toString(2);
    currentNumber.textContent = number;

    counterNote.textContent =
        `Decimal ${number} is written as ${number.toString(2)} in binary.`;

    decreaseButton.disabled = number === 0;
    increaseButton.disabled = number === 255;
}

increaseButton.addEventListener("click", () => {
    if (number < 255) {
        number++;
        updateCounter();
    }
});

decreaseButton.addEventListener("click", () => {
    if (number > 0) {
        number--;
        updateCounter();
    }
});

updateCounter();


const revealAddition = document.getElementById("revealAddition");
const additionResult = document.getElementById("additionResult");
const additionExplanation = document.getElementById("additionExplanation");

let additionRevealed = false;

revealAddition.addEventListener("click", () => {
    if (!additionRevealed) {
        additionResult.textContent = "10";
        additionExplanation.textContent =
            "Two in decimal is written as 10 in binary. The rightmost 1 + 1 gives 0, and we carry 1 to the next place.";
        revealAddition.textContent = "Hide the answer";
        additionRevealed = true;
    } else {
        additionResult.textContent = "?";
        additionExplanation.textContent =
            "What happens when we add two binary ones?";
        revealAddition.innerHTML = 'Reveal the answer <span>↗</span>';
        additionRevealed = false;
    }
});


const bitButtons = document.querySelectorAll(".bit");
const bitCount = document.getElementById("bitCount");
const byteBinary = document.getElementById("byteBinary");
const byteDecimal = document.getElementById("byteDecimal");
const resetBits = document.getElementById("resetBits");

function updateByte() {
    const bits = Array.from(bitButtons).map(button =>
        Number(button.textContent)
    );

    const binary = bits.join("");
    const decimal = parseInt(binary, 2);
    const activeBits = bits.filter(bit => bit === 1).length;

    byteBinary.textContent = binary;
    byteDecimal.textContent = decimal;
    bitCount.textContent = `${activeBits} / 8 ON`;
}

bitButtons.forEach(button => {
    button.addEventListener("click", () => {
        const isActive = button.classList.toggle("active");

        button.textContent = isActive ? "1" : "0";
        button.setAttribute("aria-pressed", String(isActive));

        const position = Number(button.dataset.bit) + 1;
        button.setAttribute(
            "aria-label",
            `Bit ${position}, value ${isActive ? 1 : 0}`
        );

        updateByte();
    });
});

resetBits.addEventListener("click", () => {
    bitButtons.forEach(button => {
        button.textContent = "0";
        button.classList.remove("active");
        button.setAttribute("aria-pressed", "false");
        button.setAttribute(
            "aria-label",
            `Bit ${Number(button.dataset.bit) + 1}, value 0`
        );
    });

    updateByte();
});

updateByte();


const quizQuestions = [
    {
        question: "What is the binary representation of decimal 2?",
        options: ["01", "10", "11", "100"],
        answer: 1,
        explanation: "10₂ means 2₁₀. The 1 in the second position represents two."
    },
    {
        question: "What is 1 + 1 in binary?",
        options: ["2", "11", "10", "01"],
        answer: 2,
        explanation: "Binary has no digit for two. So we write 0 and carry 1, giving 10."
    },
    {
        question: "How many bits make one byte?",
        options: ["2", "4", "8", "16"],
        answer: 2,
        explanation: "One byte consists of eight bits."
    }
];

let questionIndex = 0;
let quizScore = 0;
let questionAnswered = false;

const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const quizFeedback = document.getElementById("quizFeedback");
const questionProgress = document.getElementById("questionProgress");
const liveScore = document.getElementById("liveScore");
const progressFill = document.getElementById("progressFill");
const nextQuestion = document.getElementById("nextQuestion");
const questionArea = document.getElementById("questionArea");
const quizFinish = document.getElementById("quizFinish");

function loadQuestion() {
    const question = quizQuestions[questionIndex];

    questionAnswered = false;

    questionProgress.textContent =
        `QUESTION ${String(questionIndex + 1).padStart(2, "0")} / 03`;

    questionText.textContent = question.question;
    quizFeedback.textContent = "";
    nextQuestion.disabled = true;

    progressFill.style.width =
        `${((questionIndex + 1) / quizQuestions.length) * 100}%`;

    answerOptions.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "quiz-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        answerOptions.appendChild(button);
    });

    nextQuestion.textContent =
        questionIndex === quizQuestions.length - 1
            ? "SEE YOUR RESULT ↗"
            : "NEXT QUESTION ↗";
}

function selectAnswer(selectedIndex) {
    if (questionAnswered) return;

    questionAnswered = true;

    const question = quizQuestions[questionIndex];
    const buttons = answerOptions.querySelectorAll(".quiz-option");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }
    });

    if (selectedIndex === question.answer) {
        quizScore++;
        quizFeedback.textContent = "Correct. " + question.explanation;
    } else {
        buttons[selectedIndex].classList.add("incorrect");
        quizFeedback.textContent = "Not quite. " + question.explanation;
    }

    liveScore.textContent = `SCORE: ${quizScore}`;
    nextQuestion.disabled = false;
}

function showQuizResult() {
    questionArea.hidden = true;
    quizFinish.hidden = false;

    document.getElementById("finalScore").textContent =
        `${quizScore} / ${quizQuestions.length}`;

    const finalMessage = document.getElementById("finalMessage");
    const finalDescription = document.getElementById("finalDescription");

    if (quizScore === 3) {
        finalMessage.textContent = "You got it.";
        finalDescription.textContent =
            "Three out of three. You understand the basics of binary.";
    } else if (quizScore === 2) {
        finalMessage.textContent = "Almost there.";
        finalDescription.textContent =
            "A little more exploring, and you'll have it.";
    } else {
        finalMessage.textContent = "Keep questioning.";
        finalDescription.textContent =
            "Go through the experiments again. Understanding comes with practice.";
    }
}

nextQuestion.addEventListener("click", () => {
    if (!questionAnswered) return;

    if (questionIndex < quizQuestions.length - 1) {
        questionIndex++;
        loadQuestion();
    } else {
        showQuizResult();
    }
});

document.getElementById("restartQuiz").addEventListener("click", () => {
    questionIndex = 0;
    quizScore = 0;

    liveScore.textContent = "SCORE: 0";
    questionArea.hidden = false;
    quizFinish.hidden = true;

    loadQuestion();
});

loadQuestion();
