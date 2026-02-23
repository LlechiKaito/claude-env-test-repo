import { Todo } from "../types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}

export const TodoItem = ({ todo, onToggle, onRemove }: TodoItemProps) => {
  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`} data-testid="todo-item">
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          data-testid="todo-checkbox"
        />
        <span className="todo-title" data-testid="todo-title">{todo.title}</span>
      </label>
      <button
        className="todo-delete"
        onClick={() => onRemove(todo.id)}
        data-testid="todo-delete"
        aria-label="Delete"
      >
        &times;
      </button>
    </li>
  );
};
