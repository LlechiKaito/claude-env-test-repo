import { useState, FormEvent } from "react";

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
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add todo");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs to be done?"
        disabled={submitting}
        data-testid="todo-input"
      />
      <button type="submit" disabled={submitting || !title.trim()} data-testid="todo-submit">
        Add
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
};
