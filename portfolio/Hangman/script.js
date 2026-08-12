// List of Words
const words = [
    "BEDROOM","BALCONY","LIBRARY","MARKET","HOSPITAL",
    "FAMILY","FRIEND","HOLIDAY","JOURNEY","VILLAGE",
    "COUNTRY","FLOWER","GARDEN","SUNSHINE","RAINBOW",
    "BICYCLE","AIRPORT","RESTAURANT","CAMERA","PICTURE",
    "MIRROR","PILLOW","BLANKET","FOOTBALL","CRICKET"
];

let selectedWord = "";
let guessedLetters = [];
let lives = 5;

function startGame() {

    selectedWord = words[Math.floor(Math.random() * words.length)];
    guessedLetters = [];
    lives = 5;

    document.getElementById("lives").innerHTML = lives;
    document.getElementById("message").innerHTML = "";

    displayWord();
    createButtons();
}

function displayWord() {

    let output = "";

    for (let letter of selectedWord) {
        if (guessedLetters.includes(letter)) {
            output += letter + " ";
        } else {
            output += "_ ";
        }
    }

    document.getElementById("wordDisplay").innerHTML = output;

    if (!output.includes("_")) {
        document.getElementById("message").innerHTML = "You Win!";
        disableButtons();
    }
}

function createButtons() {

    let container = document.getElementById("letters");
    container.innerHTML = "";

    for (let i = 65; i <= 90; i++) {

        let button = document.createElement("button");

        button.innerHTML = String.fromCharCode(i);

        button.onclick = function () {

            guessLetter(button.innerHTML);
            button.disabled = true;

        };

        container.appendChild(button);
    }
}

function guessLetter(letter) {

    if (selectedWord.includes(letter)) {

        guessedLetters.push(letter);
        displayWord();

    } else {

        lives--;

        document.getElementById("lives").innerHTML = lives;

        if (lives <= 0) {
            document.getElementById("message").innerHTML = "Game Over!";
            disableButtons();
        }
    }
}

function disableButtons() {

    let buttons = document.querySelectorAll("#letters button");

    buttons.forEach(function(button) {
        button.disabled = true;
    });
}

function restartGame() {
    startGame();
}

startGame();