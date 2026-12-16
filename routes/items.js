// routes/items.js: the cards of the website (table "items")
// GET /api/items · POST /api/items · DELETE /api/items/:id
const express = require("express");
const pool = require("../db");

const router = express.Router();

// a new card gets the picture of its category; the keys are the allowed categories
const categoryImages = {
  coffee: "images/cappuccino.svg",
  cold: "images/iced.svg",
  tea: "images/matcha.svg",
  seasonal: "images/pumpkin.svg",
  dessert: "images/croissant.svg"
};

const MAX_PRICE = 1000000;

// returns the text of the first mistake, or null if the data is correct
function checkDrink(drink) {
  if (typeof drink.name !== "string" || drink.name.trim() === "") {
    return "Name is required";
  }
  if (drink.name.trim().length > 100) {
    return "Name must be 100 characters or less";
  }
  if (!Object.keys(categoryImages).includes(drink.category)) {
    return "Category must be coffee, cold, tea, seasonal or dessert";
  }
  if (!Number.isInteger(drink.price) || drink.price <= 0 || drink.price > MAX_PRICE) {
    return "Price must be a whole number from 1 to " + MAX_PRICE;
  }
  // oldPrice is optional: null means "no discount"
  if (drink.oldPrice !== null) {
    if (!Number.isInteger(drink.oldPrice) || drink.oldPrice <= drink.price || drink.oldPrice > MAX_PRICE) {
      return "Old price must be a whole number bigger than the price";
    }
  }
  if (typeof drink.description !== "string" || drink.description.trim() === "") {
    return "Description is required";
  }
  if (drink.description.trim().length > 300) {
    return "Description must be 300 characters or less";
  }
  return null;
}

// GET /api/items: all cards
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, category, price, old_price AS "oldPrice", image, description FROM items ORDER BY id'
    );
    res.json(result.rows);
  } catch (error) {
    console.error("GET /api/items:", error);
    res.status(500).json({ error: "Could not load the drinks" });
  }
});

// POST /api/items: adds a card (admin page)
router.post("/", async (req, res) => {
  const { name, category, price, oldPrice = null, description } = req.body || {};

  const mistake = checkDrink({ name, category, price, oldPrice, description });
  if (mistake) {
    return res.status(400).json({ error: mistake });
  }

  try {
    // $1…$6 are placeholders: the values never become a part of the SQL text
    const result = await pool.query(
      `INSERT INTO items (name, category, price, old_price, image, description)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, name, category, price, old_price AS "oldPrice", image, description`,
      [name.trim(), category, price, oldPrice, categoryImages[category], description.trim()]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("POST /api/items:", error);
    res.status(500).json({ error: "Could not save the drink" });
  }
});

// DELETE /api/items/:id: deletes a card (admin page)
router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id); // req.params values are always text

  // not a possible id (2147483647 is the biggest INTEGER in PostgreSQL)
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    return res.status(404).json({ error: "Drink not found" });
  }

  try {
    const result = await pool.query("DELETE FROM items WHERE id = $1", [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Drink not found" });
    }
    res.status(204).end(); // 204 = done, the answer has no body
  } catch (error) {
    console.error("DELETE /api/items:", error);
    res.status(500).json({ error: "Could not delete the drink" });
  }
});

module.exports = router;
