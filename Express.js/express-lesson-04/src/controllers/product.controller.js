let products = [
  { id: 1, name: "Laptop", price: 20000, category: "Electronics" },
  { id: 2, name: "Mouse", price: 500, category: "Accessories" },
  { id: 3, name: "Keyboard", price: 1000, category: "Accessories" },
  { id: 4, name: "Gaming Laptop", price: 35000, category: "Electronics" }
];

const parseId = (value) => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

function getProducts(req, res) {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, Number.parseInt(req.query.limit, 10) || 10));
  let result = [...products];

  if (req.query.category) {
    result = result.filter(p => p.category.toLowerCase() === String(req.query.category).toLowerCase());
  }
  if (req.query.sort === "price") result.sort((a, b) => a.price - b.price);
  if (req.query.sort === "-price") result.sort((a, b) => b.price - a.price);

  const start = (page - 1) * limit;
  res.status(200).json({ success: true, page, limit, total: result.length, data: result.slice(start, start + limit) });
}

function searchProducts(req, res) {
  const term = String(req.query.name || "").trim().toLowerCase();
  if (!term) return res.status(400).json({ success: false, message: "Provide ?name=searchTerm" });
  const result = products.filter(p => p.name.toLowerCase().includes(term));
  res.status(200).json({ success: true, results: result.length, data: result });
}

function getProductById(req, res) {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ success: false, message: "ID must be a positive integer" });
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ success: false, message: "Product not found" });
  res.status(200).json({ success: true, data: product });
}

function validate(body, partial = false) {
  const errors = [];
  if (!partial || body.name !== undefined) {
    if (typeof body.name !== "string" || !body.name.trim()) errors.push("name must be a non-empty string");
  }
  if (!partial || body.price !== undefined) {
    if (body.price === undefined || !Number.isFinite(Number(body.price)) || Number(body.price) < 0) errors.push("price must be a non-negative number");
  }
  if (!partial || body.category !== undefined) {
    if (typeof body.category !== "string" || !body.category.trim()) errors.push("category must be a non-empty string");
  }
  return errors;
}

function createProduct(req, res) {
  const errors = validate(req.body);
  if (errors.length) return res.status(400).json({ success: false, errors });
  const product = {
    id: products.length ? Math.max(...products.map(p => p.id)) + 1 : 1,
    name: req.body.name.trim(),
    price: Number(req.body.price),
    category: req.body.category.trim()
  };
  products.push(product);
  res.status(201).json({ success: true, message: "Product created", data: product });
}

function replaceProduct(req, res) {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ success: false, message: "Invalid product ID" });
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: "Product not found" });
  const errors = validate(req.body);
  if (errors.length) return res.status(400).json({ success: false, errors });
  products[index] = { id, name: req.body.name.trim(), price: Number(req.body.price), category: req.body.category.trim() };
  res.status(200).json({ success: true, data: products[index] });
}

function updateProduct(req, res) {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ success: false, message: "Invalid product ID" });
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ success: false, message: "Product not found" });

  const keys = Object.keys(req.body);
  const allowed = ["name", "price", "category"];
  if (!keys.length || keys.some(key => !allowed.includes(key))) {
    return res.status(400).json({ success: false, message: "Provide at least one allowed field: name, price, category" });
  }
  const errors = validate(req.body, true);
  if (errors.length) return res.status(400).json({ success: false, errors });

  if (req.body.name !== undefined) product.name = req.body.name.trim();
  if (req.body.price !== undefined) product.price = Number(req.body.price);
  if (req.body.category !== undefined) product.category = req.body.category.trim();
  res.status(200).json({ success: true, data: product });
}

function deleteProduct(req, res) {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ success: false, message: "Invalid product ID" });
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: "Product not found" });
  const deleted = products.splice(index, 1)[0];
  res.status(200).json({ success: true, message: "Product deleted", data: deleted });
}

module.exports = { getProducts, searchProducts, getProductById, createProduct, replaceProduct, updateProduct, deleteProduct };
