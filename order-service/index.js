const express = require("express");
const app = express();

app.use(express.json());

// Мысал ретінде бірнеше тапсырыс
let orders = [
  { id: 1, userId: 1, item: "Laptop" },
  { id: 2, userId: 2, item: "Phone" }
];

// Барлық тапсырыстарды алу
app.get("/orders", (req, res) => {
  res.json(orders);
});

// Жаңа тапсырыс қосу
app.post("/orders", (req, res) => {
  const { userId, item } = req.body;
  const newOrder = { id: Date.now(), userId, item };
  orders.push(newOrder);
  res.json({ message: "Order created", order: newOrder });
});

// Health-check
app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "order-service" });
});

// Серверді 3002 портында іске қосу
const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Order Service running on port ${PORT}`);
});
