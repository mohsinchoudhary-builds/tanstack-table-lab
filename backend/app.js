const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 130000, stock: 5 },
  { id: 2, name: "Mobile", category: "Electronics", price: 50000, stock: 10 },
  { id: 3, name: "Keyboard", category: "Accessories", price: 2500, stock: 15 },
  { id: 4, name: "Mouse", category: "Accessories", price: 1200, stock: 0 },
  { id: 5, name: "Monitor", category: "Electronics", price: 35000, stock: 7 },
  { id: 6, name: "Headphones", category: "Accessories", price: 4500, stock: 12 }
];

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.listen(3000, () => {
  console.log("Backend running on port 3000");
});