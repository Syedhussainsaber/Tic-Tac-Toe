
// Select elements
const cells = document.querySelectorAll(".cell");
const status = document.querySelector(".text-content");

// Game state
const boardValues = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

// Winning patterns
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

// Handle Player Click
function handleCellClick(event) {
  const index = Number(event.target.dataset.index);

  // Prevent invalid moves
  if (!gameActive || boardValues[index] !== "" || currentPlayer !== "X") {
    return;
  }

  // Human move
  makeMove(index, "X");

  if (checkGameEnd()) return;

  currentPlayer = "O";
  status.textContent = "Computer thinking...";

  // Small delay for better UX
  setTimeout(computerMove, 500);
}

// Make Move
function makeMove(index, player) {
  boardValues[index] = player;
  cells[index].textContent = player;
}

// Computer Move
function computerMove() {
  const move = getBestMove();

  makeMove(move, "O");

  if (checkGameEnd()) return;

  currentPlayer = "X";
  status.textContent = "Your turn";
}


function getBestMove() {

  // Try to win
  for (let i = 0; i < boardValues.length; i++) {
    if (boardValues[i] === "") {
      boardValues[i] = "O";
      if (checkWinner(boardValues) === "O") {
        boardValues[i] = "";
        return i;
      }
      boardValues[i] = "";
    }
  }

  // Block player
  for (let i = 0; i < boardValues.length; i++) {
    if (boardValues[i] === "") {
      boardValues[i] = "X";
      if (checkWinner(boardValues) === "X") {
        boardValues[i] = "";
        return i;
      }
      boardValues[i] = "";
    }
  }

  // Random fallback
  const emptyCells = boardValues
    .map((value, index) => value === "" ? index : null)
    .filter(value => value !== null);

  return emptyCells[Math.floor(Math.random() * emptyCells.length)];
}

// Check Winner
function checkWinner(board) {
  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;

    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      return board[a];
    }
  }
  return null;
}

// Check Game End
function checkGameEnd() {
  const winner = checkWinner(boardValues);

  if (winner) {
    gameActive = false;
    status.textContent = `${winner === "X" ? "You" : "Computer"} win!`;
    return true;
  }

  if (!boardValues.includes("")) {
    gameActive = false;
    status.textContent = "It's a draw!";
    return true;
  }

  return false;
}

// Reset Game
function resetGame() {
  boardValues.fill("");
  cells.forEach(cell => cell.textContent = "");
  currentPlayer = "X";
  gameActive = true;
  status.textContent = "Your turn";
}

// Event Listeners
cells.forEach(cell => {
  cell.addEventListener("click", handleCellClick);
});

const resetButton = document.querySelector(".reset");
if (resetButton) {
  resetButton.addEventListener("click", resetGame);
}

// Initial status
status.textContent = "Your turn";
