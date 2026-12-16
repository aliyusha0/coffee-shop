// admin.js: the admin page. Three blocks: messages, "add a drink" form, list of drinks
const inquiriesStatus = document.getElementById("inquiries-status");
const inquiriesList = document.getElementById("inquiries-list");
const drinksStatus = document.getElementById("drinks-status");
const drinksList = document.getElementById("drinks-list");
const drinkForm = document.getElementById("drink-form");
const formStatus = document.getElementById("form-status");

// shows a message; type is "", "success" or "error"; an empty text hides it
function setStatus(element, text, type) {
  element.textContent = text;
  element.className = "admin-status " + type;
  element.classList.toggle("hidden", text === "");
}

// sends a request and returns the data; throws an Error with a text for the user
async function sendRequest(url, options) {
  let response;
  try {
    response = await fetch(url, options);
  } catch (error) {
    throw new Error("The server does not answer.");
  }

  if (response.status === 204) {
    return null; // 204 has no body
  }

  // if the route does not exist, the answer is an HTML page, not JSON
  const type = response.headers.get("content-type") || "";
  if (!type.includes("application/json")) {
    throw new Error("The server has no such route yet (status " + response.status + ").");
  }

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error);
  }
  return data;
}

// textContent, not innerHTML: a visitor's text is shown as text and cannot run as code
function createText(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

// ===== block 1 · messages from visitors =====
function createInquiryItem(inquiry) {
  const item = createText("li", "admin-item", "");
  const info = createText("div", "admin-info", "");

  info.append(
    createText("h3", "", inquiry.name),
    createText("p", "admin-details", inquiry.phone + " · " + inquiry.email),
    createText("p", "", inquiry.message)
  );
  item.append(info);
  return item;
}

async function loadInquiries() {
  try {
    const inquiries = await sendRequest("/api/delivery-inquiries");
    inquiriesList.replaceChildren(...inquiries.map(createInquiryItem));
    setStatus(inquiriesStatus, inquiries.length === 0 ? "No messages yet." : "", "");
  } catch (error) {
    setStatus(inquiriesStatus, error.message, "error");
  }
}

// ===== block 3 · list of drinks with Delete buttons =====
function createDrinkItem(drink) {
  const item = createText("li", "admin-item", "");
  const info = createText("div", "admin-info", "");
  info.append(
    createText("h3", "", drink.name),
    createText("p", "admin-details", drink.category + " · " + drink.price + " ₸")
  );

  const button = createText("button", "delete-btn", "Delete");
  button.type = "button";
  button.setAttribute("aria-label", "Delete " + drink.name);
  button.addEventListener("click", () => deleteDrink(drink, button));

  item.append(info, button);
  return item;
}

async function loadDrinks() {
  try {
    const drinks = await sendRequest("/api/items");
    drinksList.replaceChildren(...drinks.map(createDrinkItem));
    setStatus(drinksStatus, drinks.length === 0 ? "No drinks yet." : "", "");
  } catch (error) {
    setStatus(drinksStatus, error.message, "error");
  }
}

async function deleteDrink(drink, button) {
  if (!confirm("Delete " + drink.name + "?")) return;

  button.disabled = true;
  try {
    await sendRequest("/api/items/" + drink.id, { method: "DELETE" });
    await loadDrinks();
  } catch (error) {
    setStatus(drinksStatus, error.message, "error");
    button.disabled = false;
  }
}

// ===== block 2 · form that adds a drink =====
drinkForm.addEventListener("submit", async (event) => {
  event.preventDefault(); // the page is not reloaded

  const oldPriceText = document.getElementById("drink-old-price").value;
  const drink = {
    name: document.getElementById("drink-name").value.trim(),
    category: document.getElementById("drink-category").value,
    price: Number(document.getElementById("drink-price").value),
    oldPrice: oldPriceText === "" ? null : Number(oldPriceText),
    description: document.getElementById("drink-description").value.trim()
  };

  const button = drinkForm.querySelector("button");
  button.disabled = true;
  try {
    // the browser checks empty fields (required, min); the server checks everything again
    const saved = await sendRequest("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(drink)
    });
    setStatus(formStatus, saved.name + " is now on the website.", "success");
    drinkForm.reset();
    await loadDrinks();
  } catch (error) {
    setStatus(formStatus, error.message, "error");
  } finally {
    button.disabled = false;
  }
});

loadInquiries();
loadDrinks();
