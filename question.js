
function checkAnswer() {
  let ans = document.getElementById("answer").value.toLowerCase().trim();
  let result = document.getElementById("result");
  let sad = document.getElementById("sad-emoji");
  let retry = document.getElementById("retry");
  let next = document.getElementById("correct-next");

  if (ans === "kaju" || ans === "prasiddhi") {
    result.innerHTML = "Correct! 💖";
    result.style.color = "white";
    next.classList.remove("hidden");
    sad.classList.add("hidden");
    retry.classList.add("hidden");
  } else {
    result.innerHTML = "Wrong answer! 😿";
    result.style.color = "yellow";
    sad.classList.remove("hidden");
    retry.classList.remove("hidden");
    next.classList.add("hidden");
  }
}
