import express from "express";

const app = express();
const PORT = 2000;

const products = [
  {
    id: 1,
    name: "ball",
    price: 200,
  },
  {
    id: 2,
    name: "bat",
    price: 500,
  },
  {
    id: 3,
    name: "pen",
    price: 20,
  },
];

app.get("/", (req, res) => {
  res.send("hello!");
});

app.get("/products", (req, res) => {
  res.send(products);
});

app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.send(product);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
