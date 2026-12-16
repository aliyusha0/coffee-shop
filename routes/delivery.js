const express = require("express");
const { Pool } = require("pg");

const router = express.Router();

const pool = new Pool({ // PostgreSQL connection pool from .env
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

router.post("/", async (req, res) => {
  const body = req.body || {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !phone || !email || !message) { // Basic required-field check
    return res.status(400).json({ ok: false, error: "Please fill in all fields." });
  }

  if (message.length > 300) { // Match client character limit
    return res.status(400).json({ ok: false, error: "Message is too long." });
  }

  try {
    const result = await pool.query( // Parameterized query prevents SQL injection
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
