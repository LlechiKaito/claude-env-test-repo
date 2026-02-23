import { useState, FormEvent } from "react";

import { ERROR_MESSAGES } from "@/constants/errors";

interface TodoFormProps {
  onAdd: (title: string) => Promise<void>;
}

export const TodoForm = ({ onAdd }: TodoFormProps) => {
  const [title, setTitle] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      setSubmitting(true);
      setError(null);
      await onAdd(title.trim());
      setTitle("");
    } catch {
      setError(ERROR_MESSAGES.ADD_TODO_FAILED);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs to be done?"
        disabled={submitting}
        data-testid="todo-input"
        className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg text-base outline-none transition-colors focus:border-blue-500"
      />
      <button
        type="submit"
        disabled={submitting || !title.trim()}
        data-testid="todo-submit"
        className="px-6 py-3 bg-blue-500 text-white rounded-lg text-base cursor-pointer transition-colors hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Add
      </button>
      {error && <p className="text-red-500">{error}</p>}
    </form>
  );
};
