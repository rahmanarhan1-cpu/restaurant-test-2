const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory order store (fine for testing; resets when server restarts)
const orders = [];

// Customer submits an order
app.post('/order', (req, res) => {
  const { customerName, phone, items } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Order must include at least one item.' });
  }

  const order = {
    id: orders.length + 1,
    customerName: customerName || 'Guest',
    phone: phone || '',
    items,
    createdAt: new Date().toISOString(),
  };

  orders.push(order);
  console.log('New order received:', order);

  res.status(201).json({ message: 'Order received', order });
});

// Admin panel reads all orders as JSON
app.get('/orders', (req, res) => {
  res.json(orders);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
