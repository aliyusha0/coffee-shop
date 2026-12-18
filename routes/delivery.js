const express = require("express");
const pool = require("../db"); // PostgreSQL connection pool for coffee_shop_db

const router = express.Router();

router.post("/", async (req, res) => {
  const body = req.body || {};
  // Safely extract and trim fields
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  // Reject incomplete submissions before touching the database
  if (!name || !phone || !email || !message) {
    return res.status(400).json({ ok: false, error: "Please fill in all fields." });
  }

  if (message.length > 300) {
    return res.status(400).json({ ok: false, error: "Message is too long." });
  }

  try {
    // Parameterized insert prevents SQL injection
    const result = await pool.query(
      `INSERT INTO delivery_inquiries (name, phone, email, message)
      VALUES ($1, $2, $3, $4)
      RETURNING id, name, phone, email, message`,
      [name, phone, email, message]
    );

    return res.status(201).json({ ok: true, inquiry: result.rows[0] });
  } catch (err) {
    console.error("SQL error:", err);
    return res.status(500).json({ ok: false, error: "Server error." });
  }
});

// All visitor messages for the admin page, the newest first
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, phone, email, message FROM delivery_inquiries ORDER BY id DESC"
    );
    return res.json(result.rows);
  } catch (err) {
    console.error("SQL error:", err);
    return res.status(500).json({ ok: false, error: "Server error." });
  }
});

module.exports = router;
