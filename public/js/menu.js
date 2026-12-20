const cartCounter = document.querySelector(".cart-counter");
const resetButton = document.querySelector(".reset-cart-btn");

const menuContainer = document.querySelector("#coffee-menu");
const menuMessage = document.querySelector("#menu-message");
const searchInput = document.querySelector("#menu-search");
const categoryFilter = document.querySelector("#category-filter");

const modal = document.querySelector(".drink-modal");
const modalTitle = document.querySelector(".modal-title");
const modalDescription = document.querySelector(".modal-description");
const modalCategory = document.querySelector(".modal-category");
const modalPrice = document.querySelector(".modal-price");
const closeButton = document.querySelector(".modal-close");

const scrollButton = document.querySelector(".scroll-top-btn");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let menuItems = [];

// UPDATE CART COUNTER

function updateCartCounter() {

  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    total += cart[i].quantity;
  }

  cartCounter.textContent = "Cart: " + total;

}

updateCartCounter();

// RESET CART

resetButton.addEventListener("click", function() {

  cart = [];

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCounter();

});

// LOAD MENU FROM DATABASE

async function loadMenu() {

  menuMessage.textContent = "Loading menu...";

  try {

    const response = await fetch("/api/items");

    if (!response.ok) {
      throw new Error("Could not load menu");
    }

    menuItems = await response.json();

    if (!Array.isArray(menuItems)) {
      throw new Error("Invalid menu data");
    }

    displayMenu(menuItems);

    menuMessage.textContent = "";

  } catch (error) {

    console.error("Menu loading error:", error);

    menuMessage.textContent =
      "Sorry, we could not load the menu. Please try again later.";

  }

}

// DISPLAY MENU CARDS

function displayMenu(items) {

  menuContainer.innerHTML = "";

  if (items.length === 0) {

    menuMessage.textContent = "No menu items found.";

    return;

  }

  menuMessage.textContent = "";

  items.forEach(function(item) {

    const card = document.createElement("div");
    card.className = "coffee-card";
    card.dataset.id = item.id;

    const heading = document.createElement("div");
    heading.className = "card-heading";

    const title = document.createElement("h2");
    title.textContent = item.name;

    const icon = document.createElement("span");
    icon.className = "coffee-icon";

    if (item.category === "coffee") {
      icon.textContent = "☕";
    } else if (item.category === "cold") {
      icon.textContent = "❄";
    } else if (item.category === "tea") {
      icon.textContent = "🍵";
    } else if (item.category === "seasonal") {
      icon.textContent = "🎃";
    } else {
      icon.textContent = "🥐";
    }

    heading.appendChild(title);
    heading.appendChild(icon);

    const description = document.createElement("p");
    description.className = "description";
    description.textContent = item.description;

    const priceContainer = document.createElement("div");

    if (item.oldPrice !== null) {

      priceContainer.className = "price-container";

      const oldPrice = document.createElement("span");
      oldPrice.className = "old-price";
      oldPrice.textContent = item.oldPrice + " tg";

      const newPrice = document.createElement("span");
      newPrice.className = "new-price";
      newPrice.textContent = item.price + " tg";

      priceContainer.appendChild(oldPrice);
      priceContainer.appendChild(newPrice);

    } else {

      priceContainer.className = "price";
      priceContainer.textContent = item.price + " tg";

    }

    const button = document.createElement("button");
    button.type = "button";
    button.className = "add-cart-btn";
    button.textContent = "Add to Cart";

    card.appendChild(heading);
    card.appendChild(description);
    card.appendChild(priceContainer);
    card.appendChild(button);

    menuContainer.appendChild(card);


    // ADD ITEM TO CART

    button.addEventListener("click", function(event) {

      event.stopPropagation();

      let found = false;

      for (let i = 0; i < cart.length; i++) {

        if (cart[i].name === item.name) {

          cart[i].quantity++;

          found = true;

          break;

        }

      }

      if (!found) {

        cart.push({
          name: item.name,
          quantity: 1
        });

      }

      localStorage.setItem("cart", JSON.stringify(cart));

      updateCartCounter();

      button.textContent = "Added!";

      setTimeout(function() {

        button.textContent = "Add to Cart";

      }, 1000);

    });


    // OPEN ITEM DETAILS

    card.addEventListener("click", function() {

      modalTitle.textContent = item.name;
      modalDescription.textContent = item.description;
      modalCategory.textContent = item.category;
      modalPrice.textContent = item.price + " tg";

      if (item.oldPrice !== null) {
        modalPrice.textContent += " (discounted from " +
          item.oldPrice + " tg)";
      }

      modal.classList.add("active");

    });

  });

}

// SEARCH AND CATEGORY FILTER

function filterMenu() {

  const searchText = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filteredItems = menuItems.filter(function(item) {

    const matchesName = item.name.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      item.category === selectedCategory;

    return matchesName && matchesCategory;

  });

  displayMenu(filteredItems);

}

searchInput.addEventListener("input", filterMenu);

categoryFilter.addEventListener("change", filterMenu);


// CLOSE MODAL

closeButton.addEventListener("click", function() {

  modal.classList.remove("active");

});

modal.addEventListener("click", function(event) {

  if (event.target === modal) {

    modal.classList.remove("active");

  }

});

document.addEventListener("keydown", function(event) {

  if (event.key === "Escape") {

    modal.classList.remove("active");

  }

});

// SCROLL TO TOP

window.onscroll = function() {

  if (document.documentElement.scrollTop > 100) {

    scrollButton.style.display = "block";

  } else {

    scrollButton.style.display = "none";

  }

};

scrollButton.addEventListener("click", function() {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});

loadMenu();
