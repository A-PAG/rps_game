// I want to play against computer
// but computer dumb :( so i have to tell it to
// generate a random number from 1 to 3, save it
// so it doesnt forget and depending on the random number generated, it
// chooses rock, paper or scissors.

function getComputerChoice() {
  let randomNumber = Math.floor(Math.random() * 3) + 1;

  switch (randomNumber) {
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

// i super smart, so
// i make computer ask me for my choice, but computer
// dumb so it forgets :((, so i make computer save it
//   in a variable for keeps.

function getHumanChoice() {
  let humanPrompt = prompt("Choose rock, paper, scissors.", "");
  return humanPrompt;
}



// Create two global variables that take human and computer score, initialize them with 0

let humanScore = 0;
let computerScore = 0;

// Create a playRound function that takes two parameters

function playGame() {
  for (let i = 0; i <= 4; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    console.log(humanScore + " : " + computerScore);
  }

  function playRound(humanChoice, computerChoice) {
    //   Make the human input case insensitive by turning everything to lower case

    humanChoice = humanChoice.toLowerCase();

    //   Write an if-else statement that evaluates between human choice and computer choise
    //   and print a message if wins, change or leave humanScore and computerScore variable

    if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      console.log(
        "You win!" +
          " " +
          humanChoice[0].toUpperCase() +
          humanChoice.slice(1) +
          " beats " +
          computerChoice,
      );
      humanScore++;
    } else if (humanChoice === computerChoice) {
      console.log("It's a tie!");
    } else {
      console.log(
        "You lose!" +
          " " +
          computerChoice[0].toUpperCase() +
          computerChoice.slice(1) +
          " beats " +
          humanChoice,
      );
      computerScore++;
    }
  }

  if (humanScore > computerScore) {
    console.log("You win. Play again!");
  } else {
    console.log("Aww, you lost! Try again!");
  }
}

playGame();
