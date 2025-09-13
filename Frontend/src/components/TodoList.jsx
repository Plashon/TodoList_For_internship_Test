import TodoItem from "./TodoListItem";

const TodoList = ({ todos, onComplete, onDelete }) => {
  if (todos.length === 0) {
    return <p className="text-gray-500">No todos yet.</p>;
  }

  return (
    <ul className="bg-white rounded shadow divide-y">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onComplete={onComplete}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default TodoList;
