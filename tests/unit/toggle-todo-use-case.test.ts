import { describe, it, expect, vi, beforeEach } from "vitest";

import { ToggleTodoUseCase } from "../../backend/src/application/use-cases/toggle-todo.use-case";
import { TodoRepository } from "../../backend/src/domain/repositories/todo-repository.interface";
import { Todo } from "../../backend/src/domain/entities/todo";
import { success, err } from "../../backend/src/domain/commons/result";
import { TODO_ERRORS } from "../../backend/src/domain/errors/todo.errors";

const createMockRepository = (): TodoRepository => ({
  save: vi.fn(),
  findAll: vi.fn(),
  findById: vi.fn(),
  update: vi.fn(),
  delete: vi.fn(),
});

describe("ToggleTodoUseCase", () => {
  let useCase: ToggleTodoUseCase;
  let mockRepo: TodoRepository;

  beforeEach(() => {
    mockRepo = createMockRepository();
    useCase = new ToggleTodoUseCase(mockRepo);
  });

  it("should toggle todo from incomplete to complete", async () => {
    const todoResult = Todo.create("Test todo");
    expect(todoResult.success).toBe(true);
    if (!todoResult.success) return;

    const todo = todoResult.data;
    vi.mocked(mockRepo.findById).mockResolvedValue(success(todo));
    vi.mocked(mockRepo.update).mockImplementation(async (t: Todo) =>
      success(t),
    );

    const result = await useCase.execute(todo.id.toString());

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.completed).toBe(true);
    }
  });

  it("should return error when todo not found", async () => {
    vi.mocked(mockRepo.findById).mockResolvedValue(
      err(TODO_ERRORS.NOT_FOUND),
    );

    const result = await useCase.execute("nonexistent-id");

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toBe(TODO_ERRORS.NOT_FOUND);
    }
    expect(mockRepo.update).not.toHaveBeenCalled();
  });
});
