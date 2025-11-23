
let score = 0;
const area = document.getElementById("game-area");
const winMsg = document.getElementById("win-msg");
const nextBtn = document.getElementById("next-btn");

function spawnHeart() {
  if (score >= 10) return;

  let heart = document.createElement("div");
  heart.innerText = "💗";
  heart.style.position = "absolute";
  heart.style.left = Math.random()*70 + "vw";
  heart.style.top = Math.random()*200 + "px";
  heart.style.fontSize = "40px";
  heart.style.cursor = "pointer";

  heart.onclick = () => {
    score++;
    document.getElementById("score").innerText = score;
    heart.remove();

    if (score >= 10) {
      winMsg.classList.remove("hidden");
      nextBtn.classList.remove("hidden");
    }
  };

  setTimeout(() => heart.remove(), 2500);
  area.appendChild(heart);
}

setInterval(spawnHeart, 800);
