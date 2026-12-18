const express = require("express");
const router = express.Router();
const productsController = require("../controllers/product.controller");

// Static route before /:id
router.get("/search", productsController.searchProducts);
router.get("/", productsController.getProducts);
router.get("/:id", productsController.getProductById);
router.post("/", productsController.createProduct);
router.put("/:id", productsController.replaceProduct);
router.patch("/:id", productsController.updateProduct);
router.delete("/:id", productsController.deleteProduct);

module.exports = router;
