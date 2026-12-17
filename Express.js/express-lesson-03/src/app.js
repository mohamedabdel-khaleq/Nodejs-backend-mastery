const express = require("express");
const userRoutes = require("./routes/user.routes");
const notFound = require("./middleware/notFound.middleware");

const app = express();

// Built-in middleware: parses incoming JSON request bodies.
app.use(express.json());

// A simple route to confirm that the API is running.
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the Express Lesson 3 API",
  });
});

// Mount the users router under this URL prefix.
app.use("/api/users", userRoutes);

// Keep the 404 middleware after all valid routes.
app.use(notFound);

module.exports = app;
