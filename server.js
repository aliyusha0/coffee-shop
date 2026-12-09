require("dotenv").config(); // Load environment variables from .env
const path = require("path");
const express = require("express");
const deliveryRouter = require("./routes/delivery"); // Delivery route with SQL logic

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // Parse JSON request bodies
app.use(express.static(path.join(__dirname, "public"))); // Serve frontend files

app.use("/api/delivery-inquiries", deliveryRouter);

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});