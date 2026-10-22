// Create a function called getComputerChoice

function getComputerChoice() {
  // Create a variable that generates a random number

  let randomNum = Math.floor(Math.random() * 3) + 1;

  // Create a switch statement, that uses randomNum as a parameter

  switch (randomNum) {
    case 1:
      return "rock";
      break;
    case 2:
      return "paper";
      break;
    case 3:
      return "scissors";
  }
}

//Create a function called getHumanChoice

function getHumanChoice() {
  //Create a variable that takes user input from prompt and converts into a string.

  let answer = prompt("Choose rock, paper, scissors.", "rock");

  //Return answer
  return answer;
}

// Create two global variables that take human and computer score, initialize them with 0

let humanScore = 0;
let computerScore = 0;

// Create a playRound function that takes two parameters

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

function playGame() {
  for (let i = 0; i <= 4; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    console.log(humanScore + " : " + computerScore)
  }

  if (humanScore > computerScore) {
    console.log("You win. Play again!");
  } else {
    console.log("Aww, you lost! Try again!");
  }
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

playGame();
