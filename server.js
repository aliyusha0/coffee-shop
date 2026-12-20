require("dotenv").config(); // Load environment variables from .env
const path = require("path");
const express = require("express");
const deliveryRouter = require("./routes/delivery"); // Delivery route with SQL logic
const itemsRouter = require("./routes/items"); // Cards: GET
const adminRouter = require("./routes/admin"); // Admin page: add, delete, messages
const galleryRouter = require("./routes/gallery");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // Parse JSON request bodies
app.use(express.static(path.join(__dirname, "public"))); // Serve frontend files

app.use("/api/delivery-inquiries", deliveryRouter);
app.use("/api/items", itemsRouter);
app.use("/api", adminRouter);
app.use("/api/gallery", galleryRouter);

// Broken JSON in a request: answer with JSON, not with an HTML page
app.use((error, req, res, next) => {
  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ error: "The request is not valid" });
  }
  console.error(error);
  res.status(500).json({ error: "Server error." });
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});