const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON request bodies
app.use(express.json());

// Basic routes
app.get("/", (req, res) => {
  res.status(200).send("Express Server is Running 🚀");
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server is healthy",
  });
});

app.get("/api/users", (req, res) => {
  res.status(200).json([
    { id: 1, name: "Mohamed" },
    { id: 2, name: "Ahmed" },
  ]);
});

// Lesson challenge solution: in-memory products
let products = [
  { id: 1, name: "Keyboard", price: 800 },
  { id: 2, name: "Mouse", price: 350 },
  { id: 3, name: "Phone", price: 12000 },
];

app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

app.get("/api/products/:id", (req, res) => {
  const productId = Number(req.params.id);
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
});

app.post("/api/products", (req, res) => {
  const { name, price } = req.body;

  if (!name || typeof price !== "number") {
    return res.status(400).json({
      message: "name and numeric price are required",
    });
  }

  const newProduct = {
    id: products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1,
    name,
    price,
  };

  products.push(newProduct);

  res.status(201).json({
    message: "Product created",
    product: newProduct,
  });
});

app.get("/api/search", (req, res) => {
  const name = String(req.query.name || "").toLowerCase();

  const results = products.filter((product =>
    product.name.toLowerCase().includes(name)
  ));

  res.status(200).json(results);
});

app.get("/api/about", (req, res) => {
  res.status(200).json({
    developer: "Mohamed",
    application: "Express Lesson 01",
    nodeEnvironment: process.env.NODE_ENV || "development",
  });
});

// 404 for routes that do not exist
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
    path: req.originalUrl,
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
