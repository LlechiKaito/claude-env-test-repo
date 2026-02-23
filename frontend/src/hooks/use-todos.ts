import { useState, useEffect, useCallback } from "react";

import { Todo } from "@/types/todo";
import { todoService } from "@/services/todo.service";
import { ERROR_MESSAGES } from "@/constants/errors";

interface UseTodosReturn {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  addTodo: (title: string) => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
  removeTodo: (id: string) => Promise<void>;
}

export const useTodos = (): UseTodosReturn => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await todoService.list();
      setTodos(res.data);
    } catch {
      setError(ERROR_MESSAGES.FETCH_TODOS_FAILED);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = async (title: string): Promise<void> => {
    const res = await todoService.create({ title });
    setTodos((prev) => [res.data, ...prev]);
  };

  const toggleTodo = async (id: string): Promise<void> => {
    const res = await todoService.toggle(id);
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? res.data : todo)),
    );
  };

  const removeTodo = async (id: string): Promise<void> => {
    await todoService.remove(id);
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return { todos, loading, error, addTodo, toggleTodo, removeTodo };
};
