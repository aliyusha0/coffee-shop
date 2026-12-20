// routes/items.js: the cards of the website (table "items")
// GET /api/items: the home page loads all drinks from here
const express = require("express");
const pool = require("../db");

const router = express.Router();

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

module.exports = router;
