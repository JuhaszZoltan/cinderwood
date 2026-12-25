const frame = document.getElementById("game");
const start = document.getElementById("start");
const full = document.getElementById("full");

// A játék csak kérésre töltődik le.
function startGame() {
  start.hidden = true;
  frame.hidden = false;
  frame.src = frame.dataset.src;

  // Van böngésző (például iPhone-on), amely keretet nem tud teljes képernyőre tenni.
  full.hidden = !frame.requestFullscreen;
}

// Betöltés után a billentyűk rögtön a játékhoz mennek.
function focusGame() {
  frame.contentWindow.focus();
}

function showFullscreen() {
  frame.requestFullscreen();
  focusGame();
}

start.addEventListener("click", startGame);
full.addEventListener("click", showFullscreen);
frame.addEventListener("load", focusGame);
