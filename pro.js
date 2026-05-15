let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
};

updateScore();

function playGame(userChoice) {

  let choices = ['Bat', 'Ball', 'Stump'];

  let randomIndex = Math.floor(Math.random() * 3);

  let computerChoice = choices[randomIndex];

  let result = '';

  if (userChoice === computerChoice) {
    result = 'Match Tie!';
    score.ties++;
  }

  else if (
    (userChoice === 'Bat' && computerChoice === 'Ball') ||
    (userChoice === 'Ball' && computerChoice === 'Stump') ||
    (userChoice === 'Stump' && computerChoice === 'Bat')
  ) {
    result = 'You Win! 🎉';
    score.wins++;
  }

  else {
    result = 'Computer Wins! 😢';
    score.losses++;
  }

  localStorage.setItem('score', JSON.stringify(score));

  document.getElementById('user-choice').innerText =
    `You chose: ${userChoice}`;

  document.getElementById('computer-choice').innerText =
    `Computer chose: ${computerChoice}`;

  document.getElementById('game-result').innerText =
    result;

  updateScore();
}

function updateScore() {

  document.getElementById('wins').innerText = score.wins;
  document.getElementById('losses').innerText = score.losses;
  document.getElementById('ties').innerText = score.ties;
}

function resetScore() {

  score = {
    wins: 0,
    losses: 0,
    ties: 0
  };

  localStorage.removeItem('score');

  updateScore();

  document.getElementById('user-choice').innerText = '';
  document.getElementById('computer-choice').innerText = '';
  document.getElementById('game-result').innerText = 'Score Reset Successfully';
}