/*let boxes = document.querySelectorAll(".box");
let resetBtn = document.getElementById("reset-Btn");
let newGameBtn = document.getElementById("new-Btn");
let msgContainer = document.getElementById("msgContainer");
let msg = document.getElementById("msg");

let turnO = true; // true = O's turn, false = X's turn
let moveCount = 0;

const winPatterns = [
  [0, 1, 2], // rows
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6], // columns
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8], // diagonals
  [2, 4, 6],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    moveCount++;
    let winner = checkWinner();
    if (winner) {
      showWinner(winner);
    } else if (moveCount === 9) {
      showDraw();
    }
  });
});

function checkWinner() {
  for (let pattern of winPatterns) {
    let a = boxes[pattern[0]].innerText;
    let b = boxes[pattern[1]].innerText;
    let c = boxes[pattern[2]].innerText;

    if (a !== "" && a === b && b === c) {
      return a;
    }
  }
  return null;
}

function showWinner(winner) {
  msg.innerText = `🎉 Winner: ${winner}`;
  msgContainer.classList.remove("hide");
  disableAllBoxes();
}

function showDraw() {
  msg.innerText = "It's a Draw!";
  msgContainer.classList.remove("hide");
  disableAllBoxes();
}

function disableAllBoxes() {
  boxes.forEach((box) => {
    box.disabled = true;
  });
}

function enableAllBoxes() {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
}

function resetGame() {
  turnO = true;
  moveCount = 0;
  enableAllBoxes();
  msgContainer.classList.add("hide");
}

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);*/




// Get all required DOM elements
const choices = document.querySelectorAll(".choice");
const msg = document.getElementById("msg");
const userScorePara = document.getElementById("user-score");
const compScorePara = document.getElementById("Comp-score");

let userScore = 0;
let compScore = 0;

const getComputerChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIndex = Math.floor(Math.random() * 3);
  return options[randIndex];
};

const drawGame = () => {
  msg.innerText = "It's a draw!";
  msg.style.backgroundColor = "#e0c700";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `You Win! ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "#28a745"; // green
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText = `You Lose! ${compChoice} beats ${userChoice}`;
    msg.style.backgroundColor = "#dc3545"; // red
  }
};

const playGame = (userChoice) => {
  const compChoice = getComputerChoice();

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWins = false;

    if (
      (userChoice === "rock" && compChoice === "scissors") ||
      (userChoice === "paper" && compChoice === "rock") ||
      (userChoice === "scissors" && compChoice === "paper")
    ) {
      userWins = true;
    }

    showWinner(userWins, userChoice, compChoice);
  }
};

// Add event listeners to all choice buttons
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.id;
    playGame(userChoice);
  });
});
