const playerButtons = document.querySelectorAll("button");
const roundDisplay = document.querySelector("#round-display");
const playerScoreDisplay = document.querySelector(".score.player");
const computerScoreDisplay = document.querySelector(".score.computer");

let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  let computerRandomNumber = Math.floor(Math.random() * 3) + 1;

  switch (computerRandomNumber) {
    case 1:
      return "rock";
      break;
    case 2:
      return "paper";
      break;
    case 3:
      return "scissors";
      break;
  }
}

// function getHumanChoice() {
//   // if (rockIsChoice) {
//   //   return "rock";
//   // } else if (paperIsChoice) {
//   //   return "paper";
//   // } else if (scissorsIsChoice) {
//   //   return "scissors";
//   // }
// }

playerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playRound(button.id, getComputerChoice());
    playGame();
    playerScoreDisplay.textContent = humanScore;
    computerScoreDisplay.textContent = computerScore;
  });
});

function playRound(humanChoice, computerChoice) {
  let humanChoiceConcatenation =
    humanChoice[0].toUpperCase() + humanChoice.slice(1);
  let computerChoiceConcatenation =
    computerChoice[0].toUpperCase() + computerChoice.slice(1);

  if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    getHumanWinAlert();
  } else if (
    (humanChoice === "rock" && computerChoice === "paper") ||
    (humanChoice === "paper" && computerChoice === "scissors") ||
    (humanChoice === "scissors" && computerChoice === "rock")
  ) {
    computerScore++;
    getComputerWinAlert();
  } else if (humanChoice === computerChoice) {
    getTieAlert();
  }

  function getHumanWinAlert() {
    roundDisplay.textContent = `Woah, you won this round! ${humanChoiceConcatenation} beats ${computerChoice}!`;
  }

  function getComputerWinAlert() {
    roundDisplay.textContent = `Aww, you lost this round! ${computerChoiceConcatenation} beats ${humanChoice}!`;
  }

  function getTieAlert() {
    roundDisplay.textContent = "It's a tie!";
  }
}

let round = 1

function resetScore() {
  humanScore = 0;
  computerScore = 0;
  roundDisplay.textContent = `Round ${++round}`;
  roundDisplay.style.color = "#576e57";
}

function playGame() {
  if (humanScore === 5) {
    roundDisplay.textContent = "You win. Play again!";
    roundDisplay.style.color = "#ff0b0b";
    resetScore();
  } else if (computerScore === 5) {
    roundDisplay.textContent = "Aww, you lost! Try again!";
    roundDisplay.style.color = "#ff0b0b";
    resetScore();
  }
}
