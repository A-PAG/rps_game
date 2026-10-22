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

function getHumanChoice() {
    let answer = String(prompt("Choose rock, paper, scissors.", "rock"))
    return answer;
}

console.log(getHumanChoice());
