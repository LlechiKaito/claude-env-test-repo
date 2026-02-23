import { useTodos } from "./hooks/use-todos";
import { TodoForm } from "./components/todo-form";
import { TodoList } from "./components/todo-list";

const App = () => {
  const { todos, loading, error, addTodo, toggleTodo, removeTodo } = useTodos();

  return (
    <div className="app">
      <h1>Todo App</h1>
      <TodoForm onAdd={addTodo} />
      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <TodoList todos={todos} onToggle={toggleTodo} onRemove={removeTodo} />
      )}
    </div>
  );
};

export default App;
