// ==========================================
// MEMORY CARD GAME
// ==========================================



// ==========================================
// CARD SYMBOLS
// ==========================================

const symbols = [

    "🍎",
    "🍎",

    "🍊",
    "🍊",

    "🍇",
    "🍇",

    "🍉",
    "🍉",


];



// ==========================================
// GAME VARIABLES
// ==========================================

// First selected card
let firstCard = null;


// Second selected card
let secondCard = null;


// Prevent clicking while cards are being checked
let lockBoard = false;


// Number of moves
let moves = 0;


// Number of matched pairs
let matches = 0;


// ==========================================
// TIMER
// ==========================================

// 90 seconds = 1 minute 30 seconds
let seconds = 90;


// Timer variable
let timer = null;


// Whether the game has ended
let gameOver = false;



// ==========================================
// HTML ELEMENTS
// ==========================================

const gameBoard =
    document.getElementById("gameBoard");


const movesDisplay =
    document.getElementById("moves");


const matchesDisplay =
    document.getElementById("matches");


const timerDisplay =
    document.getElementById("timer");


const restartBtn =
    document.getElementById("restartBtn");


const message =
    document.getElementById("message");



// ==========================================
// SHUFFLE FUNCTION
// ==========================================

function shuffle(array) {

    /*
        Fisher-Yates shuffle
        Randomly changes the order
        of the cards.
    */

    for (
        let i = array.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() * (i + 1)
            );


        [
            array[i],
            array[j]
        ] =
        [
            array[j],
            array[i]
        ];

    }

    return array;
}



// ==========================================
// CREATE GAME BOARD
// ==========================================

function createBoard() {


    // Remove old cards

    gameBoard.innerHTML = "";


    // Shuffle cards

    shuffle(symbols);


    // Create every card

    symbols.forEach(function (symbol) {


        // ==================================
        // CREATE BOOTSTRAP COLUMN
        // ==================================

        const column =
            document.createElement("div");


        /*
            Bootstrap responsive classes
        */

        column.classList.add(
            "col-6",
            "col-sm-4",
            "col-md-3",
            "card-container"
        );



        // ==================================
        // CREATE CARD
        // ==================================

        const card =
            document.createElement("div");


        card.classList.add(
            "memory-card"
        );



        // ==================================
        // SAVE SYMBOL
        // ==================================

        card.dataset.symbol =
            symbol;



        // ==================================
        // CARD HTML
        // ==================================

        card.innerHTML = `

            <div class="card-front">
                ?
            </div>

            <div class="card-back">
                ${symbol}
            </div>

        `;



        // ==================================
        // CARD CLICK EVENT
        // ==================================

        card.addEventListener(
            "click",
            flipCard
        );



        // Put card inside column

        column.appendChild(card);


        // Put column inside game board

        gameBoard.appendChild(column);

    });

}



// ==========================================
// FLIP CARD
// ==========================================

function flipCard() {


    // Don't allow cards after game ends

    if (gameOver) {

        return;

    }


    // Don't allow clicking during card check

    if (lockBoard) {

        return;

    }


    // Ignore matched cards and the same card twice

    if (
        this.classList.contains("matched") ||
        this === firstCard
    ) {

        return;

    }


    // Flip card

    this.classList.add(
        "flipped"
    );



    // ==================================
    // FIRST CARD
    // ==================================

    if (firstCard === null) {

        firstCard = this;


        // Start countdown

        startTimer();


        return;
    }



    // ==================================
    // SECOND CARD
    // ==================================

    secondCard = this;


    // Increase moves

    moves++;


    movesDisplay.textContent =
        moves;


    // Check whether cards match

    checkMatch();

}



// ==========================================
// CHECK MATCH
// ==========================================

function checkMatch() {


    const isMatch =
        firstCard.dataset.symbol ===
        secondCard.dataset.symbol;



    if (isMatch) {

        disableCards();

    }

    else {

        unflipCards();

    }

}



// ==========================================
// MATCHED CARDS
// ==========================================

function disableCards() {


    // Add matched class

    firstCard.classList.add(
        "matched"
    );


    secondCard.classList.add(
        "matched"
    );


    // Increase matches

    matches++;


    matchesDisplay.textContent =
        matches;


    // Reset selected cards

    resetBoard();



    // ==================================
    // CHECK WIN
    // ==================================

    if (
        matches ===
        symbols.length / 2
    ) {


        // Stop timer

        clearInterval(timer);

        timer = null;


        // Game finished

        gameOver = true;

        lockBoard = true;


        // Show message

        message.textContent =
            "🎉 YOU WON! ALL CARDS MATCHED!";


        message.classList.remove(
            "d-none"
        );

    }

}



// ==========================================
// WRONG MATCH
// ==========================================

function unflipCards() {


    // Lock board

    lockBoard = true;



    setTimeout(function () {


        // If game ended while waiting,
        // don't change the board

        if (gameOver) {

            return;

        }


        // Flip first card back

        firstCard.classList.remove(
            "flipped"
        );


        // Flip second card back

        secondCard.classList.remove(
            "flipped"
        );


        // Reset board

        resetBoard();


    }, 800);

}



// ==========================================
// RESET SELECTED CARDS
// ==========================================

function resetBoard() {

    firstCard = null;

    secondCard = null;

    lockBoard = false;

}



// ==========================================
// START 90-SECOND TIMER
// ==========================================

function startTimer() {


    // Timer already running?

    if (timer !== null) {

        return;

    }


    // Start timer

    timer = setInterval(function () {


        // Decrease time

        seconds--;



        // Calculate minutes

        const minutes =
            Math.floor(
                seconds / 60
            );



        // Calculate remaining seconds

        const remainingSeconds =
            seconds % 60;



        // Display timer

        timerDisplay.textContent =

            String(minutes).padStart(
                2,
                "0"
            )

            +

            ":"

            +

            String(
                remainingSeconds
            ).padStart(
                2,
                "0"
            );



        // ==================================
        // TIMER WARNING
        // ==================================

        if (
            seconds <= 30 &&
            seconds > 10
        ) {

            timerDisplay.classList.add(
                "timer-warning"
            );

        }



        // ==================================
        // TIMER DANGER
        // ==================================

        if (seconds <= 10) {

            timerDisplay.classList.remove(
                "timer-warning"
            );

            timerDisplay.classList.add(
                "timer-danger"
            );

        }



        // ==================================
        // TIME UP
        // ==================================

        if (seconds <= 0) {


            // Stop timer

            clearInterval(timer);

            timer = null;


            // Game over

            gameOver = true;

            lockBoard = true;


            // Make sure timer says 00:00

            timerDisplay.textContent =
                "00:00";


            // Show message

            message.textContent =
                "⏰ TIME'S UP! TRY AGAIN!";


            message.classList.remove(
                "d-none"
            );

        }


    }, 1000);

}



// ==========================================
// RESTART GAME
// ==========================================

function restartGame() {


    // ==================================
    // STOP OLD TIMER
    // ==================================

    clearInterval(timer);

    timer = null;



    // ==================================
    // RESET TIMER
    // ==================================

    seconds = 90;



    // ==================================
    // RESET GAME
    // ==================================

    moves = 0;

    matches = 0;

    firstCard = null;

    secondCard = null;

    lockBoard = false;

    gameOver = false;



    // ==================================
    // RESET DISPLAY
    // ==================================

    timerDisplay.textContent =
        "01:30";


    movesDisplay.textContent =
        "0";


    matchesDisplay.textContent =
        "0";



    // Remove timer colors

    timerDisplay.classList.remove(
        "timer-warning",
        "timer-danger"
    );



    // Hide message

    message.classList.add(
        "d-none"
    );



    // Clear message

    message.textContent = "";



    // ==================================
    // CREATE NEW BOARD
    // ==================================

    createBoard();

}



// ==========================================
// RESTART BUTTON
// ==========================================

restartBtn.addEventListener(
    "click",
    restartGame
);



// ==========================================
// START GAME
// ==========================================

createBoard();