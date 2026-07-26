const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");
const bestElement = document.querySelector("#best");
const startButton = document.querySelector("#start-button");
const message = document.querySelector("#message");
const star = document.querySelector("#star");
const gameArea = document.querySelector("#game-area");

let score = 0;
let seconds = 20;
let gameActive = false;
let timerId;
let moveId;
let bestScore = Number(localStorage.getItem("catch-the-star-best")) || 0;

bestElement.textContent = bestScore;

function moveStar() {
  const padding = 10;
  const maxLeft = gameArea.clientWidth - star.offsetWidth - padding;
  const maxTop = gameArea.clientHeight - star.offsetHeight - padding;
  star.style.left = `${padding + Math.random() * maxLeft}px`;
  star.style.top = `${padding + Math.random() * maxTop}px`;
}

function stopGame() {
  gameActive = false;
  clearInterval(timerId);
  clearInterval(moveId);
  star.hidden = true;
  gameArea.classList.remove("playing");
  message.hidden = false;
  message.innerHTML = `<span class="message-icon">${score >= 15 ? "★" : "✦"}</span><h2>Time's up!</h2><p>You caught <strong>${score}</strong> star${score === 1 ? "" : "s"}. ${score === bestScore && score > 0 ? "New personal best!" : "Try once more?"}</p><button id="start-button" type="button">Play again</button>`;
  document.querySelector("#start-button").addEventListener("click", startGame);
}

function startGame() {
  score = 0;
  seconds = 20;
  gameActive = true;
  scoreElement.textContent = score;
  timeElement.textContent = seconds;
  message.hidden = true;
  star.hidden = false;
  gameArea.classList.add("playing");
  moveStar();

  timerId = setInterval(() => {
    seconds -= 1;
    timeElement.textContent = seconds;
    if (seconds <= 0) stopGame();
  }, 1000);

  moveId = setInterval(moveStar, 900);
}

star.addEventListener("click", () => {
  if (!gameActive) return;
  score += 1;
  scoreElement.textContent = score;
  if (score > bestScore) {
    bestScore = score;
    bestElement.textContent = bestScore;
    localStorage.setItem("catch-the-star-best", bestScore);
  }
  moveStar();
  clearInterval(moveId);
  moveId = setInterval(moveStar, Math.max(280, 900 - score * 35));
});

startButton.addEventListener("click", startGame);
