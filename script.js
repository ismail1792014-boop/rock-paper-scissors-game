const choices = [
  { id: 'rock', name: 'Rock', translation: 'Batu', emoji: '✊' },
  { id: 'paper', name: 'Paper', translation: 'Kertas', emoji: '✋' },
  { id: 'scissors', name: 'Scissors', translation: 'Gunting', emoji: '✌️' },
];

let playerScore = 0;
let computerScore = 0;
let round = 1;

const playerScoreElement = document.querySelector('#player-score');
const computerScoreElement = document.querySelector('#computer-score');
const playerChoiceElement = document.querySelector('#player-choice');
const computerChoiceElement = document.querySelector('#computer-choice');
const playerChoiceNameElement = document.querySelector('#player-choice-name');
const computerChoiceNameElement = document.querySelector('#computer-choice-name');
const resultBanner = document.querySelector('#result-banner');
const resultMark = document.querySelector('#result-mark');
const resultTitle = document.querySelector('#result-title');
const resultDetail = document.querySelector('#result-detail');
const roundLabel = document.querySelector('#round-label');

function getChoice(choiceId) {
  return choices.find((choice) => choice.id === choiceId);
}

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function showChoice(element, nameElement, choice) {
  element.textContent = choice.emoji;
  element.setAttribute('aria-label', choice.translation);
  element.classList.add('is-selected');
  nameElement.textContent = `${choice.name} (${choice.translation})`;
}

function playRound(playerChoice) {
  const computerChoice = getComputerChoice();
  let outcome;

  showChoice(playerChoiceElement, playerChoiceNameElement, playerChoice);
  showChoice(computerChoiceElement, computerChoiceNameElement, computerChoice);

  if (playerChoice.id === computerChoice.id) {
    outcome = 'draw';
  } else if (
    (playerChoice.id === 'rock' && computerChoice.id === 'scissors') ||
    (playerChoice.id === 'scissors' && computerChoice.id === 'paper') ||
    (playerChoice.id === 'paper' && computerChoice.id === 'rock')
  ) {
    outcome = 'win';
    playerScore += 1;
  } else {
    outcome = 'lose';
    computerScore += 1;
  }

  updateScoreboard();
  showResult(outcome, playerChoice, computerChoice);
  round += 1;
  roundLabel.textContent = `RONDE ${round}`;
}

function showResult(outcome, playerChoice, computerChoice) {
  resultBanner.classList.remove('win', 'lose', 'draw');
  resultBanner.classList.add(outcome);

  if (outcome === 'win') {
    resultMark.textContent = '✓';
    resultTitle.textContent = 'You win!';
    resultDetail.textContent = `${playerChoice.translation} mengalahkan ${computerChoice.translation}. Poin untukmu!`;
  } else if (outcome === 'lose') {
    resultMark.textContent = '×';
    resultTitle.textContent = 'Computer wins';
    resultDetail.textContent = `${computerChoice.translation} mengalahkan ${playerChoice.translation}. Coba lagi!`;
  } else {
    resultMark.textContent = '=';
    resultTitle.textContent = 'Draw! (Seri)';
    resultDetail.textContent = 'Kalian memilih langkah yang sama. Belum ada poin.';
  }
}

function updateScoreboard() {
  playerScoreElement.textContent = playerScore;
  computerScoreElement.textContent = computerScore;
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  round = 1;
  updateScoreboard();
  roundLabel.textContent = 'RONDE 1';

  playerChoiceElement.textContent = '?';
  playerChoiceElement.setAttribute('aria-label', 'Belum memilih');
  computerChoiceElement.textContent = '?';
  computerChoiceElement.setAttribute('aria-label', 'Belum ada pilihan komputer');
  playerChoiceElement.classList.remove('is-selected');
  computerChoiceElement.classList.remove('is-selected');
  playerChoiceNameElement.textContent = 'Belum memilih';
  computerChoiceNameElement.textContent = 'Menunggu...';

  resultBanner.classList.remove('win', 'lose', 'draw');
  resultMark.textContent = '✦';
  resultTitle.textContent = 'Make your move!';
  resultDetail.textContent = 'Pilih salah satu untuk memulai ronde.';
}

document.querySelectorAll('.move-button').forEach((button) => {
  button.addEventListener('click', () => {
    const playerChoice = getChoice(button.dataset.choice);
    if (playerChoice) playRound(playerChoice);
  });
});

document.querySelector('#reset-button').addEventListener('click', resetGame);
