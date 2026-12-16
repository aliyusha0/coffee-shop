// index.js — my features on the home page (index.html)
// Feature 1 (R3): drink cards from the server (GET /api/items) + category filter + search
// Feature 2 (extra): sort the cards by price or name, both directions
// The data is loaded with fetch + async/await, with "Loading…" and an error message

// ----- elements on the page -----
const filterButtons = document.querySelectorAll(".filter-btn");
const drinkSearch = document.getElementById("drink-search");
const sortDrink = document.getElementById("drink-sort");
const cardsStatus = document.getElementById("cards-status");
const drinkCards = document.getElementById("drink-cards");
const cardsEmpty = document.getElementById("cards-empty");

// ----- data -----
let allDrinks = [];          // all drinks from the database
let isLoaded = false;        // becomes true when the server has answered
let currentCategory = "all"; // which category button is active

// turns the category code from the database into a nice name: "tea" → "Tea"
const categoryNames = {
  coffee: "Coffee",
  cold: "Cold",
  tea: "Tea",
  seasonal: "Seasonal",
  dessert: "Dessert"
};

// turns 2500 into "2 500 ₸"
function formatPrice(price) {
  return price.toLocaleString("ru-RU") + " ₸";
}

// ===== Feature 1 · creates one card <article> for one drink =====
function createCards(drink) {
  const box = document.createElement("article");
  box.classList.add("drink");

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
  text.textContent = drink.description;
  text.classList.add("drink-text");

  const price = document.createElement("p");
  price.classList.add("drink-price");
  price.textContent = formatPrice(drink.price);

  // if the drink has a discount, show the old price crossed out
  if (drink.oldPrice !== null) {
    const s = document.createElement("s");
    s.textContent = formatPrice(drink.oldPrice);
    price.append(" ", s);
  }

  box.append(img, tag, title, text, price);
  return box;
}

// ===== Feature 1 · shows all cards from the list; shows "Nothing found" if the list is empty =====
function renderCards(list) {
  drinkCards.replaceChildren(); // removes the old cards

  if (list.length === 0) {
    cardsEmpty.classList.remove("hidden");
    return;
  }

  cardsEmpty.classList.add("hidden");
  list.forEach((drink) => {
    drinkCards.append(createCards(drink));
  });
}

// ===== Feature 2 · returns a sorted copy of the list =====
function sortDrinks(list, sortType) {
  const sorted = [...list]; // copy, so the original order stays for "Sort: popular"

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

// ===== Feature 1 + 2 · filters by category and search, sorts, then shows the cards =====
function updateCards() {
  if (!isLoaded) return; // no data yet: keep "Loading…" or the error on the page

  const searchText = drinkSearch.value.trim().toLowerCase();

  const filtered = allDrinks.filter((drink) => {
    const matchesCategory = currentCategory === "all" || drink.category === currentCategory;
    const matchesSearch = drink.name.toLowerCase().includes(searchText);
    return matchesCategory && matchesSearch;
  });

  renderCards(sortDrinks(filtered, sortDrink.value));
}

// ----- events -----
// category buttons: highlight the clicked button and filter the cards
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    currentCategory = button.dataset.category;
    updateCards();
  });
});

// search and sort: update the cards on every change
drinkSearch.addEventListener("input", updateCards);
sortDrink.addEventListener("change", updateCards);

// ===== loads the drinks from the server, which reads them from PostgreSQL =====
async function loadDrinks() {
  cardsStatus.textContent = "Loading…";
  cardsStatus.classList.remove("error");

  try {
    const response = await fetch("/api/items");
    // fetch does not fail on 404 or 500, so the status is checked by hand
    if (!response.ok) {
      throw new Error("Server answered " + response.status);
    }
    allDrinks = await response.json();
    isLoaded = true;
    cardsStatus.classList.add("hidden");
    updateCards();
  } catch (error) {
    cardsStatus.textContent = "Sorry, the menu could not be loaded. Please try again later.";
    cardsStatus.classList.add("error");
  }
}

loadDrinks();