const express = require('express');
const app = express();
app.use(express.json());

// In-memory "database" — just an array for now
let orders = [
  { id: 1, item: "Laptop", status: "shipped", total: 75000 },
  { id: 2, item: "Mouse", status: "pending", total: 1200 },
  { id: 3, item: "Keyboard", status: "delivered", total: 3500 }
];

// GET /orders - list everything
app.get('/orders', (req, res) => {
  console.log(`[${new Date().toISOString()}] GET /orders`);
  res.json(orders);
});

// GET /orders/:id - fetch one order
app.get('/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }
  res.json(order);
});

// POST /orders - create a new order
app.post('/orders', (req, res) => {
  const { item, total } = req.body;

  if (!item || !total) {
    return res.status(400).json({ error: "item and total are required" });
  }

  const newOrder = {
    id: orders.length + 1,
    item,
    status: "pending",
    total
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});

// Health check - useful later when APIM needs to verify backend is alive
app.get('/health', (req, res) => {
  res.json({ status: "ok" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Orders API running on http://localhost:${PORT}`);
  console.log(`Try: curl http://localhost:${PORT}/orders`);
});