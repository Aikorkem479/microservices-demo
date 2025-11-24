const express = require("express");
const app = express();

app.use(express.json());

// Қарапайым қолданушылар тізімі (мысал үшін ғана)
let users = [
  { id: 1, name: "Alikorkem" },
  { id: 2, name: "Aigerim" }
];

// Барлық қолданушыларды алу
app.get("/users", (req, res) => {
  res.json(users);
});

// Жаңа қолданушы қосу (POST /users)
app.post("/users", (req, res) => {
  const { name } = req.body;
  const newUser = { id: Date.now(), name };
  users.push(newUser);
  res.json({ message: "User added", user: newUser });
});

// Health check – сервис жұмыс істеп тұр ма, соны көру үшін
app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "user-service" });
});

// Серверді 3001 портында іске қосу
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});
