// index.js — my features on the home page (index.html)
// Feature 1 (R3): drink cards built from data/items.json + category filter + search
// Feature 2 (extra): sort the cards by price or name, both directions
// Bonus: the data is loaded with fetch + async/await, with "Loading…" and an error message

// ----- elements on the page -----
const cardsBox = document.querySelector("#drink-cards");
const statusMessage = document.querySelector("#cards-status");
const emptyMessage = document.querySelector("#cards-empty");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.querySelector("#drink-search");
const sortSelect = document.querySelector("#drink-sort");

const categoryNames = {
  coffee: "Coffee",
  cold: "Cold",
  tea: "Tea",
  seasonal: "Seasonal",
  dessert: "Dessert"
};

let allDrinks = [];           // all drinks from the JSON file
let currentCategory = "all";  // which filter button is active

// turns 2500 into "2 500 ₸"
function formatPrice(price) {
  return price.toLocaleString("ru-RU") + " ₸";
}

// ===== Feature 1 · creates one card <article> for one drink object =====
function createCard(drink) {
  const card = document.createElement("article");
  card.classList.add("drink");

  const img = document.createElement("img");
  img.src = drink.image;
  img.alt = drink.name;
  img.classList.add("drink-img");

  const tag = document.createElement("span");
  tag.classList.add("drink-tag");
  tag.textContent = categoryNames[drink.category];

  const title = document.createElement("h3");
  title.textContent = drink.name;

  const text = document.createElement("p");
  text.classList.add("drink-text");
  text.textContent = drink.description;

  const price = document.createElement("p");
  price.classList.add("drink-price");
  price.textContent = formatPrice(drink.price);

  // if the drink has a discount, show the old price crossed out
  if (drink.oldPrice !== null) {
    const oldPrice = document.createElement("s");
    oldPrice.textContent = formatPrice(drink.oldPrice);
    price.append(" ", oldPrice);
  }

  card.append(img, tag, title, text, price);
  return card;
}

// ===== Feature 1 · draws the cards; shows a message when nothing matches =====
function renderCards(list) {
  cardsBox.replaceChildren(); // removes the old cards

  if (list.length === 0) {
    emptyMessage.classList.remove("hidden");
    return;
  }

  emptyMessage.classList.add("hidden");
  list.forEach((drink) => {
    cardsBox.append(createCard(drink));
  });
}

// ===== Feature 2 · returns a sorted copy of the list =====
function sortDrinks(list, sortType) {
  const sorted = [...list]; // copy, so the original order stays for "Popular"

  if (sortType === "price-asc") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortType === "price-desc") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortType === "name-asc") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortType === "name-desc") {
    sorted.sort((a, b) => b.name.localeCompare(a.name));
  }

  return sorted;
}

// ===== Feature 1 + 2 · filter by category and search text, then sort and draw =====
function updateCards() {
  const searchText = searchInput.value.trim().toLowerCase();

  const filtered = allDrinks.filter((drink) => {
    const matchesCategory = currentCategory === "all" || drink.category === currentCategory;
    const matchesSearch = drink.name.toLowerCase().includes(searchText);
    return matchesCategory && matchesSearch;
  });

  renderCards(sortDrinks(filtered, sortSelect.value));
}

// ----- events -----
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    currentCategory = button.dataset.category;
    updateCards();
  });
});

searchInput.addEventListener("input", updateCards);
sortSelect.addEventListener("change", updateCards);

// ===== Bonus · loads the drinks from data/items.json =====
async function loadDrinks() {
  statusMessage.textContent = "Loading…";

  try {
    const response = await fetch("data/items.json");
    if (!response.ok) {
      throw new Error("Server answered " + response.status);
    }
    allDrinks = await response.json();
    statusMessage.classList.add("hidden");
    updateCards();
  } catch (error) {
    statusMessage.textContent = "Sorry, the menu could not be loaded. Please try again later.";
    statusMessage.classList.add("error");
  }
}

loadDrinks();
