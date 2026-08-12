const tick = "✔️";
const cross = "❌";

let current = tick; 
let tickScore = 0;
let crossScore = 0;
let gameOver = false;

function applyMarking(id) {

    if (gameOver) return;

    let box = document.getElementById(id);

    if (box.innerHTML != "") {
        return;
    }

    box.innerHTML = applySign();

    checkWinner();
}

function applySign() {

    if (current == tick) {

        current = cross;

    } else {

        current = tick;

    }

    return current;
}

function checkWinner() {

    let t1 = document.getElementById("t1").innerHTML;
    let t2 = document.getElementById("t2").innerHTML;
    let t3 = document.getElementById("t3").innerHTML;

    let m1 = document.getElementById("m1").innerHTML;
    let m2 = document.getElementById("m2").innerHTML;
    let m3 = document.getElementById("m3").innerHTML;

    let b1 = document.getElementById("b1").innerHTML;
    let b2 = document.getElementById("b2").innerHTML;
    let b3 = document.getElementById("b3").innerHTML;

    if (t1 != "" && t1 == t2 && t2 == t3) {
        winner(t1);
    }

    else if (m1 != "" && m1 == m2 && m2 == m3) {
        winner(m1);
    }

    else if (b1 != "" && b1 == b2 && b2 == b3) {
        winner(b1);
    }

    else if (t1 != "" && t1 == m1 && m1 == b1) {
        winner(t1);
    }

    else if (t2 != "" && t2 == m2 && m2 == b2) {
        winner(t2);
    }

    else if (t3 != "" && t3 == m3 && m3 == b3) {
        winner(t3);
    }

    else if (t1 != "" && t1 == m2 && m2 == b3) {
        winner(t1);
    }

    else if (t3 != "" && t3 == m2 && m2 == b1) {
        winner(t3);
    }

    else {

        let boxes = document.querySelectorAll(".box");
        let count = 0;

        boxes.forEach(function(box) {

            if (box.innerHTML != "") {
                count++;
            }

        });

        if (count == 9) {

            document.getElementById("winner").innerHTML = "Game Draw!";
            gameOver = true;

        }

    }

}

function winner(player) {

    gameOver = true;

    document.getElementById("winner").innerHTML = player + "Winner";

    if (player == tick) {

        tickScore++;
        document.getElementById("tickScore").innerHTML = tickScore;

    }

    else {

        crossScore++;
        document.getElementById("crossScore").innerHTML = crossScore;

    }

}

function restartGame() {
    
    let boxes = document.querySelectorAll(".box");
    
    boxes.forEach(function(box) {
        
        box.innerHTML = "";
        
    });
    
    gameOver = false;
    
    current = current == tick? cross:tick ;

    document.getElementById("winner").innerHTML = "";

}

function resetScore() {

    tickScore = 0;
    crossScore = 0;

    document.getElementById("tickScore").innerHTML = 0;
    document.getElementById("crossScore").innerHTML = 0;

    restartGame();

}