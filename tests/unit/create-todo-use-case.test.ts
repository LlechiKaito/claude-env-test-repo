import { describe, it, expect, vi, beforeEach } from "vitest";

import { CreateTodoUseCase } from "../../backend/src/application/use-cases/create-todo.use-case";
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

describe("CreateTodoUseCase", () => {
  let useCase: CreateTodoUseCase;
  let mockRepo: TodoRepository;

  beforeEach(() => {
    mockRepo = createMockRepository();
    useCase = new CreateTodoUseCase(mockRepo);
  });

  it("should create a todo and return dto", async () => {
    vi.mocked(mockRepo.save).mockImplementation(async (todo: Todo) =>
      success(todo),
    );

    const result = await useCase.execute("Buy groceries");

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.title).toBe("Buy groceries");
      expect(result.data.completed).toBe(false);
      expect(result.data.id).toBeDefined();
      expect(result.data.createdAt).toBeDefined();
    }
    expect(mockRepo.save).toHaveBeenCalledOnce();
  });

  it("should return error when title is empty", async () => {
    const result = await useCase.execute("");

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toBe(TODO_ERRORS.TITLE_EMPTY);
    }
    expect(mockRepo.save).not.toHaveBeenCalled();
  });

  it("should propagate error when repository save fails", async () => {
    vi.mocked(mockRepo.save).mockRejectedValue(new Error("DB error"));

    await expect(useCase.execute("Buy groceries")).rejects.toThrow("DB error");
  });
});
