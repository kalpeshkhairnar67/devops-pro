
const express = require("express");
const path = require("path");
const pool = require("./db");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

// GET: Fetch all products
app.get("/api/products", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM products ORDER BY id"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// POST: Add a new product
app.post("/api/products", async (req, res) => {
  const { name, price, category, image } = req.body;

  if (!name || price === undefined || !category) {
    return res.status(400).json({
      error: "Name, price and category are required"
    });
  }

  const productPrice = Number(price);

  if (!Number.isFinite(productPrice) || productPrice < 0) {
    return res.status(400).json({
      error: "Invalid product price"
    });
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO products (name, price, category, image)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, productPrice, category, image || null]
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// POST: Subscribe
app.post("/api/subscribe", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email required" });
  }

  try {
    await pool.query(
      "INSERT INTO subscribers(email) VALUES($1) ON CONFLICT DO NOTHING",
      [email]
    );

    res.json({ message: "Subscribed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
