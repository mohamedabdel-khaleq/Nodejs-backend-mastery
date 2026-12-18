const express = require("express");
const productRoutes = require("./routes/product.routes");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "Express Lesson 4 API is running" });
});

app.use("/api/products", productRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

module.exports = app;
