const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const scoreP1 = document.getElementById("scoreP1");
const scoreP2 = document.getElementById("scoreP2");
const scoreDraw = document.getElementById("scoreDraw");

const pvpBtn = document.getElementById("pvpBtn");
const aiBtn = document.getElementById("aiBtn");

let board = ["","","","","","","","",""];
let currentPlayer = "X";  
let mode = "pvp";
let active = true;

let p1 = 0, p2 = 0, draw = 0;

const wins = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

cells.forEach(c => c.onclick = play);


function setMode(m) {
  mode = m;
  pvpBtn.classList.toggle("active", m === "pvp");
  aiBtn.classList.toggle("active", m === "ai");
  newGame(); 
}


function play(e) {
  const i = e.target.dataset.index;
  if (board[i] || !active) return;

  makeMove(i, currentPlayer);

  if (checkWin(currentPlayer)) return finish();
  if (!board.includes("")) return drawGame();

  if (mode === "ai" && currentPlayer === "X") {
    currentPlayer = "O";
    statusText.textContent = "AI's turn";
    setTimeout(aiPlay, 300);
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatus();
  }
}


function aiPlay() {

  
  for (let w of wins) {
    let e = w.filter(i => board[i] === "");
    let o = w.filter(i => board[i] === "O");
    if (o.length === 2 && e.length === 1) {
      makeMove(e[0], "O");
      return afterAIMove();
    }
  }

 
  for (let w of wins) {
    let e = w.filter(i => board[i] === "");
    let x = w.filter(i => board[i] === "X");
    if (x.length === 2 && e.length === 1) {
      makeMove(e[0], "O");
      return afterAIMove();
    }
  }

 
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      makeMove(i, "O");
      return afterAIMove();
    }
  }
}

function afterAIMove() {
  if (checkWin("O")) return finish();
  if (!board.includes("")) return drawGame();
  currentPlayer = "X";
  statusText.textContent = "Player 1's turn";
}


function makeMove(i, p) {
  board[i] = p;
  cells[i].textContent = p;
}

function checkWin(p) {
  for (let w of wins) {
    if (w.every(i => board[i] === p)) {
      w.forEach(i => cells[i].classList.add("win"));
      return true;
    }
  }
  return false;
}

function finish() {
  active = false;
  if (currentPlayer === "X") {
    statusText.textContent = "Player 1 wins";
    scoreP1.textContent = ++p1;
  } else {
    statusText.textContent = mode === "ai" ? "AI wins" : "Player 2 wins";
    scoreP2.textContent = ++p2;
  }
}

function drawGame() {
  active = false;
  statusText.textContent = "Draw";
  scoreDraw.textContent = ++draw;
}

function updateStatus() {
  statusText.textContent =
    currentPlayer === "X" ? "Player 1's turn" : "Player 2's turn";
}


function playAgain() {
  resetBoardOnly();
}


function newGame() {
  p1 = p2 = draw = 0;
  scoreP1.textContent = scoreP2.textContent = scoreDraw.textContent = 0;
  resetBoardOnly();
}


function resetBoardOnly() {
  board = ["","","","","","","","",""];
  currentPlayer = "X";
  active = true;
  statusText.textContent = "Player 1's turn";

  cells.forEach(c => {
    c.textContent = "";
    c.classList.remove("win");
  });
}
