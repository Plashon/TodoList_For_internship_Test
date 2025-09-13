import api from "./api";

const API_URL = "/todo-list";

const createTodo = async (title) => {
  return await api.post(`${API_URL}/add`, { title });
};

const getAllTodos = async () => {
  return await api.get(`${API_URL}/get`);
};

const completeList = async (id) => {
  return await api.put(`${API_URL}/complete/${id}`);
};

const deleteTodo = async (id) => {
  return await api.delete(`${API_URL}/delete/${id}`);
};

const TodoListService = {
  createTodo,
  getAllTodos,
  completeList,
  deleteTodo
};

export default TodoListService;