import { useEffect, useState } from "react";
import TodoListForm from "../../components/TodoListForm";
import TodoList from "../../components/TodoList";
import TodoListService from "../../service/todolist.service";

const Home = () => {
  const [todos, setTodos] = useState([]);

  // โหลด todo ทั้งหมด
  const fetchTodos = async () => {
    try {
      const res = await TodoListService.getAllTodos();
       console.log(res.data);
      setTodos(res.data); // <-- ต้องดูว่า API คืน data รูปแบบไหน
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // เพิ่ม todo
  const handleAdd = async (title) => {
    try {
      await TodoListService.createTodo(title);
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  // ทำให้ todo เสร็จสิ้น
  const handleComplete = async (id) => {
    try {
      await TodoListService.completeList(id);
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  // ลบ todo
  const handleDelete = async (id) => {
    try {
      await TodoListService.deleteTodo(id);
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Todo List</h1>
      <TodoListForm onAdd={handleAdd} />
      <TodoList todos={todos} onComplete={handleComplete} onDelete={handleDelete} />
    </div>
  );
};

export default Home;
