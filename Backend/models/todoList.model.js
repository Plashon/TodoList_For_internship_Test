const pool = require("../Database/db");

exports.getTodos = async () => {
  const result = await pool.query("SELECT * FROM todos ORDER BY id ASC");
  return result.rows;
};

exports.createTodo = async (title) => {
  const result = await pool.query(
    "INSERT INTO todos (title) VALUES ($1) RETURNING *",
    [title]
  );
  return result.rows[0];
};

exports.deleteTodo = async (id) => {
  const result = await pool.query(
    "DELETE FROM todos WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
};

exports.completeList = async (id) => {
  const result = await pool.query(
    "UPDATE todos SET completed = TRUE WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
};
