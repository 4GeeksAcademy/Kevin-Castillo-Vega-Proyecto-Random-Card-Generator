window.onload = function () {
  const suits = ["♦", "♥", "♠", "♣"];
  const suitClasses = ["diamond", "heart", "spade", "club"];
  const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

  const randomSuit = Math.floor(Math.random() * suits.length);
  const randomValue = Math.floor(Math.random() * values.length);

  const card = document.querySelector(".card");
  const top = document.querySelector(".top");
  const number = document.querySelector(".number");
  const bottom = document.querySelector(".bottom");

  card.className = "card " + suitClasses[randomSuit];

  top.innerHTML = suits[randomSuit];
  number.innerHTML = values[randomValue];
  bottom.innerHTML = suits[randomSuit];
};