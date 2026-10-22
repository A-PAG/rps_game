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

  let answer = String(prompt("Choose rock, paper, scissors.", "rock"));

  //Return answer
  return answer;
}

//Create two global variables that take human and computer score, initialize them with 0

let humanScore = 0
let computerScore = 0

console.log(getHumanChoice());
