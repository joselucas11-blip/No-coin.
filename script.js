
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const timerDisplay = document.getElementById("timer");
const scoreDisplay = document.getElementById("score");
const startButton = document.getElementById("startButton");

let running = false;
let score = 0;
let seconds = 0;
let playerLane = 1;
let obstacles = [];
let lastTime = 0;
let spawnTime = 0;
let animationId;

const lanes = [0.2, 0.5, 0.8];

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;

  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function drawPlayer() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;

  const x = w * lanes[playerLane];
  const y = h - 65;

  ctx.fillStyle = "#ffd43b";
  ctx.fillRect(x - 17, y - 20, 34, 40);

  ctx.fillStyle = "#171717";
  ctx.fillRect(x - 9, y - 10, 5, 5);
  ctx.fillRect(x + 4, y - 10, 5, 5);
}

function drawObstacles() {
  const w = canvas.clientWidth;

  obstacles.forEach(obstacle => {
    const x = w * lanes[obstacle.lane];

    ctx.fillStyle = "#ef4444";
    ctx.fillRect(x - 20, obstacle.y, 40, 40);
  });
}

function drawRoad() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;

  ctx.fillStyle = "#303c52";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "#718096";
  ctx.setLineDash([15, 12]);
  ctx.lineWidth = 3;

  ctx.beginPath();
  ctx.moveTo(w / 3, 0);
  ctx.lineTo(w / 3, h);
  ctx.moveTo((w / 3) * 2, 0);
  ctx.lineTo((w / 3) * 2, h);
  ctx.stroke();

  ctx.setLineDash([]);
}

function drawGame() {
  drawRoad();
  drawPlayer();
  drawObstacles();
}

function moveLeft() {
  if (running) playerLane = Math.max(0, playerLane - 1);
}

function moveRight() {
  if (running) playerLane = Math.min(2, playerLane + 1);
}

function spawnObstacle() {
  obstacles.push({
    lane: Math.floor(Math.random() * 3),
    y: -45
  });
}

function updateGame(delta) {
  spawnTime += delta;

  if (spawnTime > 1100) {
    spawnObstacle();
    spawnTime = 0;
  }

  obstacles.forEach(obstacle => {
    obstacle.y += 230 * delta / 1000;
  });

  const playerY = canvas.clientHeight - 65;

  for (const obstacle of obstacles) {
    if (
      obstacle.lane === playerLane &&
      obstacle.y + 40 > playerY - 20 &&
      obstacle.y < playerY + 20
    ) {
      endGame();
      return;
    }
  }

  obstacles = obstacles.filter(
    obstacle => obstacle.y < canvas.clientHeight
  );

  score += Math.floor(delta / 100);
  scoreDisplay.textContent = "Moedas: " + score;
}

function gameLoop(timestamp) {
  if (!running) return;

  const delta = Math.min(timestamp - lastTime, 50);
  lastTime = timestamp;

  updateGame(delta);
  drawGame();

  animationId = requestAnimationFrame(gameLoop);
}

function updateTimer() {
  if (!running) return;

  seconds++;
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;

  timerDisplay.textContent =
    String(minutes).padStart(2, "0") + ":" +
    String(remaining).padStart(2, "0");

  setTimeout(updateTimer, 1000);
}

function startGame() {
  cancelAnimationFrame(animationId);

  running = true;
  score = 0;
  seconds = 0;
  playerLane = 1;
  obstacles = [];
  spawnTime = 0;

  scoreDisplay.textContent = "Moedas: 0";
  timerDisplay.textContent = "00:00";
  startButton.textContent = "REINICIAR";

  lastTime = performance.now();

  drawGame();
  animationId = requestAnimationFrame(gameLoop);
  setTimeout(updateTimer, 1000);
}

function endGame() {
  running = false;
  cancelAnimationFrame(animationId);

  drawGame();

  alert("TREM 1, VOCÊ 0!\nSua pontuação: " + score);
  startButton.textContent = "JOGAR NOVAMENTE";
}

startButton.addEventListener("click", startGame);

document.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
    moveLeft();
  }

  if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
    moveRight();
  }
});

let touchStartX = 0;

canvas.addEventListener("touchstart", event => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

canvas.addEventListener("touchend", event => {
  const difference =
    event.changedTouches[0].clientX - touchStartX;

  if (Math.abs(difference) > 25) {
    if (difference < 0) moveLeft();
    else moveRight();
  }
}, { passive: true });

function openSection(id) {
  document.querySelectorAll("main section").forEach(section => {
    if (section.id !== "game" && section.id !== "menu") {
      section.hidden = section.id !== id;
    }
  });
}

function openRanking() {
  openSection("ranking");
}

function openChat() {
  openSection("chat");
}

function openSkins() {
  openSection("skins");
}

function openMaps() {
  openSection("maps");
}

function openBugs() {
  openSection("bugs");
}

function sendMessage() {
  const input = document.getElementById("chatInput");
  const messages = document.getElementById("chatMessages");

  if (!input.value.trim()) return;

  const message = document.createElement("p");
  message.textContent = "Você: " + input.value;

  messages.appendChild(message);
  input.value = "";
}

function sendBug() {
  const input = document.getElementById("bugInput");
  const messages = document.getElementById("bugMessages");

  if (!input.value.trim()) return;

  const message = document.createElement("p");
  message.textContent = "Bug: " + input.value;

  messages.appendChild(message);
  input.value = "";
}

function createSkin() {
  alert("Sistema de criação de skins será adicionado!");
}

drawGame();
      
