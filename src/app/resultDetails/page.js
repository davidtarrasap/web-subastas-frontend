"use client";

function changeImage(image) {
  const mainImage = document.querySelector(".auction-image img");
  mainImage.src = image.src;
}

function updateTimeRemaining() {
  const timeRemaining = document.querySelector(".time-left");
  let timeLeft = "2 days";
  timeRemaining.innerHTML = `Time left: <strong>${timeLeft}</strong>`;
}

function placeBid() {
  const priceElement = document.querySelectorAll(".price");
  const currentPrice = parseInt(priceElement[1].textContent.split("")[0]);

  const newPrice = currentPrice + 10;
  priceElement[1].textContent = `${newPrice} EUR`;

  alert("¡Puja realizada!");
}

function addToCart() {
  alert("Producto añadido al carrito");
}

function addToList() {
  alert("Producto añadido a la lsita");
}

function init() {
  updateTimeRemaining();

  const bidButton = document.querySelector(
    ".action-buttons button:nth-child(1)"
  );
  const cartButton = document.querySelector(
    ".action-buttons button:nth-child(2)"
  );
  const listButton = document.querySelector(
    ".action-buttons button:nth-child(3)"
  );

  bidButton.addEventListener("click", placeBid);
  cartButton.addEventListener("click", addToCart);
  listButton.addEventListener("click", addToList);
}

document.addEventListener("DOMContentLoaded", init);
