let body = document.body;
let choose = document.querySelector(".upper");

let winnerStatus = document.createElement("div");
winnerStatus.className = "winnerStatus";
choose.appendChild(winnerStatus);

let stone = document.querySelector(".Rock");
let scissors = document.querySelector(".Scissors");
let paper = document.querySelector(".Paper");
let userColor = document.querySelector(".user-color-status");
let resetButton = document.querySelector(".reset");
let draw = document.querySelector(".draw");
let iconContainer = document.querySelector(".icon-container");
let declareWinner = document.querySelector(".winner-status");
let winnerColor = document.querySelector(".winner-color");
let userStatus = document.querySelector(".user");
let compStatus = document.querySelector(".comp");
let colorstatContainer = document.querySelector(".color-stat");
let compChoice = document.querySelector(".comp-choice");

//scores
let userScore = 0;
let computerScore = 0;
let drawRoundsCounter = 0;

let result = stone.addEventListener("click", () => {
  userChoice(stone.className);
  generateComputerChoice();
});

scissors.addEventListener("click", () => {
  console.log(scissors.className);
  userChoice(scissors.className);
  generateComputerChoice(scissors.className);
});

paper.addEventListener("click", () => {
  console.log(paper.className);
  userChoice(paper.className);
  generateComputerChoice(paper.className);
});

stone.addEventListener("click", () => {
  userChoice(stone.className);
  generateComputerChoice(stone.className);
});

resetButton.addEventListener("click", () => {
  resetScore();
});

let computerChoices = ["Rock", "Scissors", "Paper"];

let userValue = "";
let computerChoice = "";

function userChoice(userChoice) {
  userValue = userChoice;
}

function generateComputerChoice(className) {
  let randomElement =
    computerChoices[Math.floor(Math.random() * computerChoices.length)];

  computerChoice = randomElement;
  iconContainer.append(stone);
  compChoice.innerHTML = `datorns val: ${randomElement}`;

  generateWinner(computerChoice, userValue);
}

function generateWinner(computer, user) {
  colorstatContainer.appendChild(userColor);
  declareWinner.innerHTML = "";

  console.log(`comp choice ${computer}, user choice ${user}`);

  if (
    (computer == "Scissors" && user == "Scissors") ||
    (computer == "Rock" && user == "Rock") ||
    (computer == "Paper" && user == "Paper")
  ) {
    userColor.innerHTML = "Lika!";
    user = "";
    computer = "";
    drawRoundsCounter++;
    userColor.style.backgroundColor = "#8585C7";
    drawRounds(drawRoundsCounter);

    //user loses
  } else if (
    (computer == "Rock" && user == "Scissors") ||
    (computer == "Scissors" && user == "Paper") ||
    (computer == "Paper" && user == "Rock")
  ) {
    userColor.innerHTML = "Du förlora!";
    userColor.style.backgroundColor = "red";
    user = "";
    computer = "";
    computerScore++;
  } else if (
    //user winns
    (user == "Rock" && computer == "Scissors") ||
    (user == "Scissors" && computer == "Paper") ||
    (user == "Paper" && computer == "Rock")
  ) {
    userColor.innerHTML = "Du vann!";
    userColor.style.backgroundColor = "green";
    user = "";
    computer = "";
    userScore++;
  }
  winnerStatus.innerHTML = `
  <div class= you-container> 
   <p class="you">Du</p>
   <p class="user-score">${userScore}</p>
  </div>
  <div class= comp-container>
  <p class="comp">Datorn</p>
  <p class="computer-score">${computerScore}</p
  </div>
  `;
  drawRounds(userScore, computerScore);
  winsOverTen(userScore, computerScore);
}

function winsOverTen(computerScore, userScore) {
  if (computerScore == 10) {
    resetScore();
    declareWinner.innerHTML = "Grattis! Du vann";
  } else if (userScore == 10) {
    resetScore();
    declareWinner.innerHTML = "Datorn vann!";
  }
}

function resetScore() {
  if (userScore > 0 || computerScore > 0 || drawRoundsCounter > 0) {
    userScore = 0;
    computerScore = 0;
    drawRoundsCounter = 0;
    userColor.remove();
    compChoice.innerHTML = "";
    winnerStatus.innerHTML = `
  <div class= you-container> 
   <p class="you">You</p>
   <p class="user-score">${userScore}</p>
  </div>
  <div class= comp-container>
  <p class="comp">Comp</p>
  <p class="computer-score">${computerScore}</p
  </div>
  `;
    drawRounds(drawRoundsCounter);
  }
}

function drawRounds(counter) {
  draw.innerHTML = `<p style:"margin-left: auto;
  ">Antalet oavgjorda: ${counter}</p>`;
}
