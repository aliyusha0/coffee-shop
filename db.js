// db.js: the connection to PostgreSQL. The settings come from .env
const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD
});

// if the database stops while the server is running, write the error, do not crash
pool.on("error", (error) => {
  console.error("Database connection error:", error.message);
});

module.exports = pool;
