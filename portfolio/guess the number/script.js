
let secretNumber = Math.floor(Math.random() * 100) + 1;

let moves = 0;

let timeLeft = 90;
let timer;

const guessInput = document.getElementById("guess");
const checkBtn = document.getElementById("checkBtn");
const restartBtn = document.getElementById("restartBtn");
const giveUpBtn = document.getElementById("giveUp");

const result = document.getElementById("result");
const movesText = document.getElementById("moves");
const timerText = document.getElementById("timer");

const flipCard = document.getElementById("flipCard");
const secretText = document.getElementById("secretNumber");

const gameOver = document.getElementById("gameOverScreen");
const reason = document.getElementById("reason");
const gameNumber = document.getElementById("gameNumber");

startTimer();

function startTimer() {

    clearInterval(timer);

    timer = setInterval(function () {

        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;

        if (seconds < 10) {
            seconds = "0" + seconds;
        }

        timerText.innerHTML = " Time : " + minutes + ":" + seconds;

        if (timeLeft <= 30) {
            timerText.style.color = "orange";
        }

        if (timeLeft <= 10) {
            timerText.style.color = "red";
        }

        if (timeLeft <= 0) {

            clearInterval(timer);

            showGameOver("TIME UP!");

        }

        timeLeft--;

    }, 1000);

}

checkBtn.addEventListener("click", checkGuess);

guessInput.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {

        checkGuess();

    }

});

function checkGuess() {

    let guess = Number(guessInput.value);

    if (guess === "" || guess < 1 || guess > 100) {

        result.innerHTML = "Enter a number between 1 and 100";

        return;

    }

    moves++;

    movesText.innerHTML = moves;

    if (guess === secretNumber) {

        result.innerHTML = " Bingo!";

        secretText.innerHTML = secretNumber;

        flipCard.classList.add("flip");

        clearInterval(timer);

        checkBtn.disabled = true;

        guessInput.disabled = true;

    }

    else if (guess < secretNumber) {

        result.innerHTML = "Go Higher";

        guessInput.classList.add("shake");

        setTimeout(function () {

            guessInput.classList.remove("shake");

        }, 400);

    }

    else {

        result.innerHTML = "Go Lower";

        guessInput.classList.add("shake");

        setTimeout(function () {

            guessInput.classList.remove("shake");

        }, 400);

    }

}


giveUpBtn.addEventListener("click", function () {

    clearInterval(timer);

    showGameOver("You Give Up");

});

function showGameOver(message) {

    reason.innerHTML = message;

    gameNumber.innerHTML = secretNumber;

    gameOver.style.display = "flex";

}

restartBtn.addEventListener("click", restartGame);

function restartGame() {

    clearInterval(timer);

    secretNumber = Math.floor(Math.random() * 100) + 1;

    moves = 0;

    timeLeft = 90;

    result.innerHTML = "Start Guessing...";

    movesText.innerHTML = "0";

    guessInput.value = "";

    guessInput.disabled = false;

    checkBtn.disabled = false;

    timerText.style.color = "green";

    flipCard.classList.remove("flip");

    gameOver.style.display = "none";

    startTimer();

}