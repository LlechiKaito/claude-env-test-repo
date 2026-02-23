import { describe, it, expect } from "vitest";

import { Todo } from "../../backend/src/domain/entities/todo";
import { TODO_ERRORS } from "../../backend/src/shared/errors/todo.errors";

describe("Todo Entity", () => {
  describe("create", () => {
    it("should create a todo with valid title", () => {
      const result = Todo.create("Buy groceries");

      expect(result.ok).toBe(true);
      if (result.ok) {
        expect(result.value.title.toString()).toBe("Buy groceries");
        expect(result.value.completed).toBe(false);
        expect(result.value.id.toString()).toBeDefined();
        expect(result.value.createdAt).toBeInstanceOf(Date);
      }
    });

    it("should trim whitespace from title", () => {
      const result = Todo.create("  Buy groceries  ");

      expect(result.ok).toBe(true);
      if (result.ok) {
        expect(result.value.title.toString()).toBe("Buy groceries");
      }
    });

    it("should return error when title is empty", () => {
      const result = Todo.create("");

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error).toBe(TODO_ERRORS.TITLE_EMPTY);
      }
    });

    it("should return error when title is only whitespace", () => {
      const result = Todo.create("   ");

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error).toBe(TODO_ERRORS.TITLE_EMPTY);
      }
    });

    it("should return error when title exceeds 100 characters", () => {
      const longTitle = "a".repeat(101);
      const result = Todo.create(longTitle);

      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.error).toBe(TODO_ERRORS.TITLE_TOO_LONG);
      }
    });

    it("should accept title with exactly 100 characters", () => {
      const title = "a".repeat(100);
      const result = Todo.create(title);

      expect(result.ok).toBe(true);
    });
  });

  describe("toggleCompleted", () => {
    it("should toggle from incomplete to complete", () => {
      const createResult = Todo.create("Test todo");
      expect(createResult.ok).toBe(true);
      if (!createResult.ok) return;

      const toggled = createResult.value.toggleCompleted();

      expect(toggled.completed).toBe(true);
      expect(toggled.id.equals(createResult.value.id)).toBe(true);
      expect(toggled.title.toString()).toBe(createResult.value.title.toString());
    });

    it("should toggle from complete to incomplete", () => {
      const createResult = Todo.create("Test todo");
      expect(createResult.ok).toBe(true);
      if (!createResult.ok) return;

      const toggled = createResult.value.toggleCompleted().toggleCompleted();

      expect(toggled.completed).toBe(false);
    });
  });

  describe("reconstruct", () => {
    it("should reconstruct a todo from raw data", () => {
      const result = Todo.reconstruct({
        id: "test-id-123",
        title: "Existing todo",
        completed: true,
        createdAt: new Date("2024-01-01"),
      });

      expect(result.ok).toBe(true);
      if (result.ok) {
        expect(result.value.id.toString()).toBe("test-id-123");
        expect(result.value.title.toString()).toBe("Existing todo");
        expect(result.value.completed).toBe(true);
        expect(result.value.createdAt).toEqual(new Date("2024-01-01"));
      }
    });

    it("should return error when reconstructing with invalid title", () => {
      const result = Todo.reconstruct({
        id: "test-id",
        title: "",
        completed: false,
        createdAt: new Date(),
      });

      expect(result.ok).toBe(false);
    });
  });
});
