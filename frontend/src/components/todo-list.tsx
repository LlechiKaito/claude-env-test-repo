import { Todo } from "@/types/todo";
import { TodoItem } from "@/components/todo-item";

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}

export const TodoList = ({ todos, onToggle, onRemove }: TodoListProps) => {
  if (todos.length === 0) {
    return (
      <p className="text-center py-5 text-gray-500" data-testid="empty-message">
        No todos yet. Add one above!
      </p>
    );
  }

  return (
    <ul className="list-none" data-testid="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
};
