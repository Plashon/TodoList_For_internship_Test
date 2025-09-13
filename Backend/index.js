// index.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const todoListRouter = require("./routers/todoList.routes");


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// เชื่อม route
app.use('/api/todo-list', todoListRouter);

app.get("/", (req, res) => {
  res.send("<h1>Hello todo list API</h1>");
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
