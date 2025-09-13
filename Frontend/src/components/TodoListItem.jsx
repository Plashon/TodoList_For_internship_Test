const TodoListItem = ({ todo, onComplete, onDelete }) => {
  return (
    <li
      className={`flex justify-between items-center p-2 ${
        todo.completed ? "line-through text-gray-400" : "text-black"
      }`}
    >
      <span>{todo.title}</span>
      <div className="flex gap-2">
        {!todo.completed && (
          <button
            onClick={() => onComplete(todo.id)}
            className="bg-green-500 text-white px-2 py-1 rounded"
          >
            Complete
          </button>
        )}
        <button
          onClick={() => onDelete(todo.id)}
          className="bg-red-500 text-white px-2 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TodoListItem;
