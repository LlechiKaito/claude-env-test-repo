import { describe, it, expect, vi, beforeEach } from "vitest";

import { CreateTodoUseCase } from "../../backend/src/application/use-cases/create-todo.use-case";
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

describe("CreateTodoUseCase", () => {
  let useCase: CreateTodoUseCase;
  let mockRepo: TodoRepository;

  beforeEach(() => {
    mockRepo = createMockRepository();
    useCase = new CreateTodoUseCase(mockRepo);
  });

  it("should create a todo and return dto", async () => {
    vi.mocked(mockRepo.save).mockImplementation(async (todo: Todo) =>
      ok(todo),
    );

    const result = await useCase.execute("Buy groceries");

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.title).toBe("Buy groceries");
      expect(result.value.completed).toBe(false);
      expect(result.value.id).toBeDefined();
      expect(result.value.createdAt).toBeDefined();
    }
    expect(mockRepo.save).toHaveBeenCalledOnce();
  });

  it("should return error when title is empty", async () => {
    const result = await useCase.execute("");

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toBe(TODO_ERRORS.TITLE_EMPTY);
    }
    expect(mockRepo.save).not.toHaveBeenCalled();
  });

  it("should return error when repository save fails", async () => {
    vi.mocked(mockRepo.save).mockResolvedValue(
      err(TODO_ERRORS.CREATE_FAILED),
    );

    const result = await useCase.execute("Buy groceries");

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toBe(TODO_ERRORS.CREATE_FAILED);
    }
  });
});
