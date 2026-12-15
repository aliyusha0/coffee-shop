// Countdown timer
// Counts down to the end of the offers (days, hours, minutes, seconds)
// and updates the page every second.
const OFFER_END = new Date("2026-12-31T23:59:59");

const daysEl = document.querySelector("#countdown-days");
const hoursEl = document.querySelector("#countdown-hours");
const minutesEl = document.querySelector("#countdown-minutes");
const secondsEl = document.querySelector("#countdown-seconds");
const countdownMessage = document.querySelector("#countdown-message");

let countdownTimer = null;

function updateCountdown() {
  const diff = OFFER_END - new Date();

  if (diff <= 0) {
    daysEl.textContent = "0";
    hoursEl.textContent = "0";
    minutesEl.textContent = "0";
    secondsEl.textContent = "0";
    countdownMessage.textContent = "The offers have ended. Watch for new ones!";
    if (countdownTimer !== null) {
      clearInterval(countdownTimer);
    }
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysEl.textContent = days;
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
countdownTimer = setInterval(updateCountdown, 1000);

// Price calculator
const itemSelect = document.querySelector("#calc-item");
const quantityInput = document.querySelector("#calc-quantity");
const discountSelect = document.querySelector("#calc-discount");
const subtotalEl = document.querySelector("#calc-subtotal");
const savedEl = document.querySelector("#calc-saved");
const totalEl = document.querySelector("#calc-total");
const errorEl = document.querySelector("#calc-error");
const statusEl = document.querySelector("#calc-status");

function formatPrice(value) {
  return `${Math.round(value).toLocaleString("ru-RU")} ₸`;
}

function calculateTotal() {
  const price = Number(itemSelect.value);
  const discount = Number(discountSelect.value);
  const quantityText = quantityInput.value.trim();
  const quantity = Number(quantityText);

  if (
    quantityText === "" ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > 20
  ) {
    errorEl.textContent = "Enter a whole quantity from 1 to 20.";
    subtotalEl.textContent = formatPrice(0);
    savedEl.textContent = formatPrice(0);
    totalEl.textContent = formatPrice(0);
    return;
  }

  errorEl.textContent = "";

  const subtotal = price * quantity;
  const saved = (subtotal * discount) / 100;

  subtotalEl.textContent = formatPrice(subtotal);
  savedEl.textContent = formatPrice(saved);
  totalEl.textContent = formatPrice(subtotal - saved);
}

// Fills the drink list with the items received from the server.
function renderItemOptions(items) {
  itemSelect.replaceChildren();

  for (const item of items) {
    const option = document.createElement("option");
    option.value = item.price;
    option.textContent = `${item.name} — ${formatPrice(item.price)}`;
    itemSelect.append(option);
  }
}

// Loads drinks and prices from the database: GET /api/items.
// Shows "Loading..." while waiting and an error message if the server fails.
async function loadItems() {
  statusEl.textContent = "Loading drinks...";

  try {
    const response = await fetch("/api/items");

    if (!response.ok) {
      throw new Error(`Server answered with status ${response.status}`);
    }

    const items = await response.json();

    if (items.length === 0) {
      statusEl.textContent = "No drinks available yet.";
      return;
    }

    renderItemOptions(items);
    statusEl.textContent = "";
    calculateTotal();
  } catch (error) {
    statusEl.textContent = "Could not load drinks. Please try again later.";
  }
}

itemSelect.addEventListener("input", calculateTotal);
quantityInput.addEventListener("input", calculateTotal);
discountSelect.addEventListener("input", calculateTotal);

loadItems();
