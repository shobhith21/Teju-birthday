const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
const celebrateButton = document.getElementById("celebrate-btn");
const blessingButton = document.getElementById("blessing-btn");

const confettiColors = [
  "#ff8f5a",
  "#ffd86f",
  "#54d39d",
  "#7fb2ff",
  "#f472b6",
  "#fff1d0"
];

let confettiPieces = [];
let lastFrameTime = 0;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function createPiece(originX, originY, spread = 1) {
  return {
    x: originX,
    y: originY,
    size: randomBetween(6, 12),
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
    velocityX: randomBetween(-4.8, 4.8) * spread,
    velocityY: randomBetween(-8.5, -3.2) * spread,
    rotation: randomBetween(0, Math.PI * 2),
    rotationSpeed: randomBetween(-0.18, 0.18),
    gravity: randomBetween(0.08, 0.16),
    life: randomBetween(110, 170)
  };
}

function burstConfetti(x = window.innerWidth / 2, y = window.innerHeight * 0.25, amount = 120, spread = 1) {
  for (let index = 0; index < amount; index += 1) {
    confettiPieces.push(createPiece(x, y, spread));
  }
}

function drawPiece(piece) {
  ctx.save();
  ctx.translate(piece.x, piece.y);
  ctx.rotate(piece.rotation);
  ctx.fillStyle = piece.color;
  ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.7);
  ctx.restore();
}

function animateConfetti(timestamp) {
  if (!lastFrameTime) {
    lastFrameTime = timestamp;
  }

  const delta = timestamp - lastFrameTime;
  lastFrameTime = timestamp;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confettiPieces = confettiPieces.filter((piece) => {
    piece.x += piece.velocityX * (delta / 16);
    piece.y += piece.velocityY * (delta / 16);
    piece.velocityY += piece.gravity * (delta / 16);
    piece.rotation += piece.rotationSpeed * (delta / 16);
    piece.life -= delta / 16;

    drawPiece(piece);
    return piece.life > 0 && piece.y < canvas.height + 40;
  });

  window.requestAnimationFrame(animateConfetti);
}

if (celebrateButton) {
  celebrateButton.addEventListener("click", () => {
    burstConfetti(window.innerWidth * 0.5, window.innerHeight * 0.3, 180, 1.2);
  });
}

if (blessingButton) {
  blessingButton.addEventListener("click", () => {
    burstConfetti(window.innerWidth * 0.25, window.innerHeight * 0.4, 90, 0.9);
    burstConfetti(window.innerWidth * 0.75, window.innerHeight * 0.4, 90, 0.9);
  });
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
burstConfetti(window.innerWidth * 0.5, window.innerHeight * 0.22, 180, 1.15);
window.requestAnimationFrame(animateConfetti);
