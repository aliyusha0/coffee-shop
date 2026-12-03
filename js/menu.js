const coffeeCards = document.querySelectorAll(".coffee-card");
const cartCounter = document.querySelector(".cart-counter");
const resetButton = document.querySelector(".reset-cart-btn");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const drinks = [
  {
    name: "Americano",
    calories: 15,
    caffeine: "150 mg",
    size: "250 ml",
    ingredients: "Espresso, hot water",
    description: "A classic coffee with a rich aroma and a smooth, bold taste."
  },
  {
    name: "Matcha",
    calories: 120,
    caffeine: "70 mg",
    size: "250 ml",
    ingredients: "Matcha powder, milk, sugar",
    description: "Finely ground green tea with a fresh, earthy flavor and a creamy texture."
  },
  {
    name: "Espresso",
    calories: 5,
    caffeine: "65 mg",
    size: "30 ml",
    ingredients: "Ground coffee, water",
    description: "A small but powerful shot of coffee with an intense flavor and a rich crema."
  },
  {
    name: "Bubble Tea",
    calories: 250,
    caffeine: "45 mg",
    size: "400 ml",
    ingredients: "Tea, milk, tapioca pearls, sugar",
    description: "A refreshing, sweet tea with milk and chewy tapioca pearls."
  },
  {
    name: "Glace",
    calories: 180,
    caffeine: "80 mg",
    size: "300 ml",
    ingredients: "Coffee, ice cream, ice",
    description: "Chilled coffee with a scoop of ice cream. A sweet and refreshing summer treat."
  },
  {
    name: "Cappuccino",
    calories: 110,
    caffeine: "75 mg",
    size: "200 ml",
    ingredients: "Espresso, steamed milk, milk foam",
    description: "Espresso blended with steamed milk and a thick layer of silky foam."
  },
  {
    name: "Lavender raf",
    calories: 220,
    caffeine: "75 mg",
    size: "250 ml",
    ingredients: "Espresso, cream, vanilla, lavender",
    description: "Cream, vanilla and lavender. A smooth coffee with a delicate floral flavor."
  },
  {
    name: "Iced latte",
    calories: 130,
    caffeine: "130 mg",
    size: "300 ml",
    ingredients: "Double espresso, cold milk, ice",
    description: "Double espresso, cold milk and ice. A refreshing drink for warm days."
  },
  {
    name: "Pumpkin latte",
    calories: 190,
    caffeine: "75 mg",
    size: "250 ml",
    ingredients: "Espresso, pumpkin, cinnamon, nutmeg, milk",
    description: "Spiced pumpkin, cinnamon and nutmeg. A warm and cozy seasonal drink."
  },
  {
    name: "Butter croissant",
    calories: 270,
    caffeine: "0 mg",
    size: "80 g",
    ingredients: "Wheat flour, butter, milk, sugar, yeast",
    description: "Baked every morning with real butter. A fresh and crispy pastry."
  }
];


function updateCartCounter() {

  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    total += cart[i].quantity;
  }

  cartCounter.textContent = "Cart: " + total;

}

updateCartCounter();

resetButton.addEventListener("click", function() {

  cart = [];

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCounter();

});

coffeeCards.forEach(function(card) {

  const button = card.querySelector(".add-cart-btn");

  button.addEventListener("click", function(event) {

    event.stopPropagation();

    const index = Number(card.dataset.index);

    const drinkName = drinks[index].name;

    let found = false;

    for (let i = 0; i < cart.length; i++) {

      if (cart[i].name === drinkName) {

        cart[i].quantity++;

        found = true;

      }

    }

    if (!found) {

      cart.push({
        name: drinkName,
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

});

const modal = document.querySelector(".drink-modal");

const modalTitle = document.querySelector(".modal-title");
const modalDescription = document.querySelector(".modal-description");
const modalCalories = document.querySelector(".modal-calories");
const modalCaffeine = document.querySelector(".modal-caffeine");
const modalSize = document.querySelector(".modal-size");
const modalIngredients = document.querySelector(".modal-ingredients");

const closeButton = document.querySelector(".modal-close");

coffeeCards.forEach(function(card) {

  card.addEventListener("click", function() {

    const index = Number(card.dataset.index);

    const drink = drinks[index];

    modalTitle.textContent = drink.name;
    modalDescription.textContent = drink.description;
    modalCalories.textContent = drink.calories + " kcal";
    modalCaffeine.textContent = drink.caffeine;
    modalSize.textContent = drink.size;
    modalIngredients.textContent = drink.ingredients;

    modal.classList.add("active");

  });

});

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

const scrollButton = document.querySelector(".scroll-top-btn");

window.onscroll = function () {

    if (document.documentElement.scrollTop > 100) {
        scrollButton.style.display = "block";
    } else {
        scrollButton.style.display = "none";
    }

};

scrollButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
