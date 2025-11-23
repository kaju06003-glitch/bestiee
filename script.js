
const flowers = ["🌸","🌺","🌼","💮"];
for (let i = 0; i < 15; i++) {
  let f = document.createElement("div");
  f.className = "flower";
  f.innerText = flowers[Math.floor(Math.random()*flowers.length)];
  f.style.position = "fixed";
  f.style.top = "-50px";
  f.style.left = Math.random()*100 + "vw";
  f.style.fontSize = "30px";
  f.style.animation = "fall 6s linear infinite";
  f.style.animationDelay = Math.random()*5 + "s";
  document.body.appendChild(f);
}
