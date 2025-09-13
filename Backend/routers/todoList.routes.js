const express = require("express");
const router = express.Router();
const todoListController = require("../controllers/todoList.controller");

router.get("/get", todoListController.getTodos);
router.post("/add", todoListController.createTodo);
router.delete("/delete/:id", todoListController.deleteTodo);
router.put("/complete/:id", todoListController.completeList);

module.exports = router;
