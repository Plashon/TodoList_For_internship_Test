const Todo = require("../models/todoList.model");

exports.getTodos = async (req, res) => {
  try {
    const todos = await Todo.getTodos();
    if (todos.length === 0) {
      return res.status(404).json({ message: "No tasks found" });
    }
    res.json(todos);
  } catch (err) {
    res.status(500).json({error: err.message });
  }
};

exports.createTodo = async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });

    const newTodo = await Todo.createTodo(title);
    res.status(201).json(newTodo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Todo.deleteTodo(id);

    if (!deleted) return res.status(404).json({ message: "task not found" });
    res.json({ message: "task is deleted " });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.completeList = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Todo.completeList(id);

    if (!updated) return res.status(404).json({ message: "Todo not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
