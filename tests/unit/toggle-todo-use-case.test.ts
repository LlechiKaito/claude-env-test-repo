import { describe, it, expect, vi, beforeEach } from "vitest";

import { ToggleTodoUseCase } from "../../backend/src/application/use-cases/toggle-todo.use-case";
import { TodoRepository } from "../../backend/src/domain/repositories/todo-repository.interface";
import { Todo } from "../../backend/src/domain/entities/todo";
import { ok, err } from "../../backend/src/shared/result";
import { TODO_ERRORS } from "../../backend/src/shared/errors/todo.errors";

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
    expect(todoResult.ok).toBe(true);
    if (!todoResult.ok) return;

    const todo = todoResult.value;
    vi.mocked(mockRepo.findById).mockResolvedValue(ok(todo));
    vi.mocked(mockRepo.update).mockImplementation(async (t: Todo) =>
      ok(t),
    );

    const result = await useCase.execute(todo.id.toString());

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.completed).toBe(true);
    }
  });

  it("should return error when todo not found", async () => {
    vi.mocked(mockRepo.findById).mockResolvedValue(
      err(TODO_ERRORS.NOT_FOUND),
    );

    const result = await useCase.execute("nonexistent-id");

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toBe(TODO_ERRORS.NOT_FOUND);
    }
    expect(mockRepo.update).not.toHaveBeenCalled();
  });
});
