//list of file paths
const symbols = [
  'images/bat.png',
  'images/candle.png',
  'images/ghost-custom.png',
  'images/halloween-day.png',
  'images/mummy.png',
  'images/pumpkin (1).png',
  'images/pumpkin.png',
  'images/ghost.png',
  'images/candy.png'
];


let cards = [...symbols, ...symbols];  //duplicate symbols to create pairs
let flippedCards = [];
let matchedCount = 0;
let moves = 0;
let time = 0;
let timerInterval = null;
let gameStarted = false;

//DOM elements
const gameBoard = document.getElementById('gameBoard');
const movesDisplay = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const popup = document.getElementById('winnerPopup');
const resultText = document.getElementById('resultText');

// Shuffle cards
function shuffle(array) {
  return array.sort(() => 0.5 - Math.random());
}

// Create cards
function createBoard() {
  gameBoard.innerHTML = '';      // clear the board
  cards = shuffle(cards);       //shuffle cards 
  cards.forEach(symbol => {
    const card = document.createElement('div');
    card.classList.add('card');        // add css styling
    card.dataset.symbol = symbol;
    card.innerHTML = ''; // initially empty (card back)
    gameBoard.appendChild(card);       //add card to board
  }); 
}

// Start game
startBtn.addEventListener('click', () => {
  if (gameStarted) return;      //prevent multiple starts
  gameStarted = true;
  resetStats();
  createBoard();
  enableCardClicks();
  startTimer();
  startBtn.disabled = true;
  restartBtn.disabled = false;
});

// Restart game
restartBtn.addEventListener('click', () => {
  restartGame();
});
//function to reset game state and UI.
function restartGame() {
  gameStarted = false;
  stopTimer();
  resetStats();
  popup.style.display = 'none';     
  createBoard();
  startBtn.disabled = false;
  restartBtn.disabled = true;
}

// Reset stats
function resetStats() {
  flippedCards = [];
  matchedCount = 0;
  moves = 0;
  time = 0;
  movesDisplay.innerText = 'Moves: 0';
  timerDisplay.innerText = 'Time: 0s';
}

// Timer
function startTimer() {
  timerInterval = setInterval(() => {
    time++;
    timerDisplay.innerText = `Time: ${time}s`;
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

// Card click logic
function enableCardClicks() {
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
      // Ignore click if card is already flipped/matched or two cards are flipped
      if (
        card.classList.contains('flipped') ||
        card.classList.contains('matched') ||
        flippedCards.length === 2
      ) return;

      card.classList.add('flipped');
      card.innerHTML = `<img src="${card.dataset.symbol}" alt="card" />`;
      flippedCards.push(card);
// when two cards are flipped
      if (flippedCards.length === 2) {
        moves++;
        movesDisplay.innerText = `Moves: ${moves}`;
        checkMatch();
      }
    });
  });
}

// Check for match fliped cards
function checkMatch() {
  const [card1, card2] = flippedCards;
 // If image paths match, it's a correct pair
  if (card1.dataset.symbol === card2.dataset.symbol) {
    card1.classList.add('matched');
    card2.classList.add('matched');
    matchedCount += 2;
    flippedCards = [];
 // Check if all pairs are matched
    if (matchedCount === cards.length) {
      stopTimer();
      setTimeout(() => {
        resultText.innerText = `You won in ${moves} moves and ${time} seconds!`;
        popup.style.display = 'flex';
      }, 500);
    }
  } else {
     // If not matched, flip both cards back after a delay
    setTimeout(() => {
      card1.classList.remove('flipped');
      card2.classList.remove('flipped');
      card1.innerHTML = '';
      card2.innerHTML = '';
      flippedCards = [];
    }, 1000);
  }
}
