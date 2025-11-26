const board = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

let currentPlayer = "X";
let gameActive = true;


let gameState = ["", "", "", "", "", "", "", "", ""];


const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],   
    [0,3,6], [1,4,7], [2,5,8],   
    [0,4,8], [2,4,6]             
];

board.forEach(cell => {
    cell.addEventListener("click", () => handleCellClick(cell));
});


function handleCellClick(cell) {
    const index = cell.getAttribute("data-index");

    if (gameState[index] !== "" || !gameActive) return;

    gameState[index] = currentPlayer;
    cell.textContent = currentPlayer;

    checkWinner();
}


function checkWinner() {
    let won = false;

    for (let pattern of winPatterns) {
        let [a, b, c] = pattern;

        
        if (gameState[a] === "" || gameState[b] === "" || gameState[c] === "")
            continue;

        
        if (gameState[a] === gameState[b] && gameState[b] === gameState[c]) {
            won = true;
            break;
        }
    }

    if (won) {
        statusText.textContent = `Player ${currentPlayer} Wins!`;
        gameActive = false;
        return;
    }


    if (!gameState.includes("")) {
        statusText.textContent = "It's a Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "Y" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}


resetBtn.addEventListener("click", () => {
    gameState = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    currentPlayer = "X";
    statusText.textContent = "Player X's turn";

    board.forEach(cell => cell.textContent = "");
});
