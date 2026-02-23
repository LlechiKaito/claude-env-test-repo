import { Todo } from "../../domain/entities/todo";
import { TodoRepository } from "../../domain/repositories/todo-repository.interface";
import { Result, err } from "../../shared/result";
import { TodoResponseDto } from "../dtos/todo.dto";
import { toTodoResponseDto } from "../dtos/todo.mapper";

export class CreateTodoUseCase {
  constructor(private readonly todoRepository: TodoRepository) {}

  async execute(title: string): Promise<Result<TodoResponseDto, string>> {
    const todoResult = Todo.create(title);

    if (!todoResult.ok) {
      return err(todoResult.error);
    }

    const saveResult = await this.todoRepository.save(todoResult.value);

    if (!saveResult.ok) {
      return err(saveResult.error);
    }

    return { ok: true, value: toTodoResponseDto(saveResult.value) };
  }
}
