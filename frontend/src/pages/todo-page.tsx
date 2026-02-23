import { useTodos } from "@/hooks/use-todos";
import { TodoForm } from "@/components/todo-form";
import { TodoList } from "@/components/todo-list";

export function TodoPage() {
  const { todos, loading, error, addTodo, toggleTodo, removeTodo } = useTodos();

  return (
    <div className="max-w-xl mx-auto mt-10 px-5">
      <h1 className="text-2xl font-bold text-center mb-6 text-gray-900">Todo App</h1>
      <TodoForm onAdd={addTodo} />
      {loading && <p className="text-center py-5 text-gray-500">Loading...</p>}
      {error && <p className="text-center py-5 text-red-500">{error}</p>}
      {!loading && !error && (
        <TodoList todos={todos} onToggle={toggleTodo} onRemove={removeTodo} />
      )}
    </div>
  );
}
