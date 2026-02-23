import { Todo } from "@/types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}

export const TodoItem = ({ todo, onToggle, onRemove }: TodoItemProps) => {
  return (
    <li
      className="flex items-center justify-between px-4 py-3 bg-white rounded-lg mb-2 shadow-sm"
      data-testid="todo-item"
    >
      <label className="flex items-center gap-3 flex-1 cursor-pointer">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          data-testid="todo-checkbox"
          className="w-5 h-5 cursor-pointer"
        />
        <span
          className={`${todo.completed ? "line-through text-gray-400" : ""}`}
          data-testid="todo-title"
        >
          {todo.title}
        </span>
      </label>
      <button
        className="text-red-500 text-2xl leading-none px-1 hover:text-red-700"
        onClick={() => onRemove(todo.id)}
        data-testid="todo-delete"
        aria-label="Delete"
      >
        &times;
      </button>
    </li>
  );
};
