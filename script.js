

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


function getHumanChoice() {
  return prompt("Choose rock, paper, scissors.", "");
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  humanChoice.toLowerCase();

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
    return alert("It's a tie!");
  }

  function getHumanWinAlert() {
    return alert(
      `Woah, you won this round! ${humanChoiceConcatenation} beats ${computerChoice}!`,
    );
  }
  function getComputerWinAlert() {
    return alert(
      `Aww, you lost this round! ${computerChoiceConcatenation} beats ${humanChoice}`,
    );
  }
}

function playGame() {
  for (let i = 0; i <= 4; i++) {
    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    alert(humanScore + " : " + computerScore);
  }

  if (humanScore > computerScore) {
    return alert("You win. Play again!");
  } else if (humanScore < computerScore) {
    return alert("Aww, you lost! Try again!");
  } else {
    return alert("It's a tie! Play again!");
  }
}

playGame();
