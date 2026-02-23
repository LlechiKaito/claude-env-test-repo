import { Todo } from "../types/todo";

const API_BASE = "/api/todos";

export const todoService = {
  async list(): Promise<Todo[]> {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error("Failed to fetch todos");
    return res.json();
  },

  async create(title: string): Promise<Todo> {
    const res = await fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) {
      const body = await res.json();
      throw new Error(body.error || "Failed to create todo");
    }
    return res.json();
  },

  async toggle(id: string): Promise<Todo> {
    const res = await fetch(`${API_BASE}/${id}/toggle`, {
      method: "PATCH",
    });
    if (!res.ok) throw new Error("Failed to toggle todo");
    return res.json();
  },

  async remove(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete todo");
  },
};
