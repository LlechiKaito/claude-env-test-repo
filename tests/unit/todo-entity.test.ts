import { describe, it, expect } from "vitest";

import { Todo } from "../../backend/src/domain/entities/todo";
import { TODO_ERRORS } from "../../backend/src/domain/errors/todo.errors";

describe("Todo Entity", () => {
  describe("create", () => {
    it("should create a todo with valid title", () => {
      const result = Todo.create("Buy groceries");

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.title.toString()).toBe("Buy groceries");
        expect(result.data.completed).toBe(false);
        expect(result.data.id.toString()).toBeDefined();
        expect(result.data.createdAt).toBeInstanceOf(Date);
      }
    });

    it("should trim whitespace from title", () => {
      const result = Todo.create("  Buy groceries  ");

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.title.toString()).toBe("Buy groceries");
      }
    });

    it("should return error when title is empty", () => {
      const result = Todo.create("");

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error).toBe(TODO_ERRORS.TITLE_EMPTY);
      }
    });

    it("should return error when title is only whitespace", () => {
      const result = Todo.create("   ");

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error).toBe(TODO_ERRORS.TITLE_EMPTY);
      }
    });

    it("should return error when title exceeds 100 characters", () => {
      const longTitle = "a".repeat(101);
      const result = Todo.create(longTitle);

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error).toBe(TODO_ERRORS.TITLE_TOO_LONG);
      }
    });

    it("should accept title with exactly 100 characters", () => {
      const title = "a".repeat(100);
      const result = Todo.create(title);

      expect(result.success).toBe(true);
    });
  });

  describe("toggleCompleted", () => {
    it("should toggle from incomplete to complete", () => {
      const createResult = Todo.create("Test todo");
      expect(createResult.success).toBe(true);
      if (!createResult.success) return;

      const toggled = createResult.data.toggleCompleted();

      expect(toggled.completed).toBe(true);
      expect(toggled.id.equals(createResult.data.id)).toBe(true);
      expect(toggled.title.toString()).toBe(createResult.data.title.toString());
    });

    it("should toggle from complete to incomplete", () => {
      const createResult = Todo.create("Test todo");
      expect(createResult.success).toBe(true);
      if (!createResult.success) return;

      const toggled = createResult.data.toggleCompleted().toggleCompleted();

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

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.id.toString()).toBe("test-id-123");
        expect(result.data.title.toString()).toBe("Existing todo");
        expect(result.data.completed).toBe(true);
        expect(result.data.createdAt).toEqual(new Date("2024-01-01"));
      }
    });

    it("should return error when reconstructing with invalid title", () => {
      const result = Todo.reconstruct({
        id: "test-id",
        title: "",
        completed: false,
        createdAt: new Date(),
      });

      expect(result.success).toBe(false);
    });
  });
});
