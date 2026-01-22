const wordDisplay = document.getElementById("currentWord");
const input = document.getElementById("userInput");
const timeText = document.getElementById("timer");
const scoreText = document.getElementById("points");
const levelSelect = document.getElementById("level");
const resultBox = document.getElementById("result");

const words = [
    "apple", "computer", "keyboard", "javascript", "program",
    "screen", "window", "internet", "typing", "speed",
    "browser", "logic", "simple", "practice", "focus"
];

let timeLeft = 20;
let score = 0;
let currentWord = "";
let difficulty = localStorage.getItem("level") || "easy";

levelSelect.value = difficulty;

// Pick random word
function pickWord() {
    currentWord = words[Math.floor(Math.random() * words.length)];
    wordDisplay.innerText = currentWord;
}

// Update timer
function countdown() {
    timeLeft--;
    timeText.innerText = timeLeft;

    if (timeLeft <= 0) {
        endGame();
    }
}

// End game screen
function endGame() {
    clearInterval(timerInterval);
    resultBox.innerHTML = `
        <h2>Time’s up!</h2>
        <p>Your Score: ${score}</p>
        <button onclick="location.reload()">Restart</button>
    `;
    resultBox.style.display = "flex";
}

// Input check
input.addEventListener("input", () => {
    if (input.value === currentWord) {
        score++;
        scoreText.innerText = score;
        input.value = "";
        pickWord();

        if (difficulty === "easy") timeLeft += 4;
        else if (difficulty === "medium") timeLeft += 2;
        else timeLeft += 1;
    }
});

// Difficulty change
levelSelect.addEventListener("change", (e) => {
    difficulty = e.target.value;
    localStorage.setItem("level", difficulty);
});

// Start game
pickWord();
input.focus();
const timerInterval = setInterval(countdown, 1000);
