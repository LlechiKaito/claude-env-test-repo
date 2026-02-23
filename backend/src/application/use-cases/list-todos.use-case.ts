import { TodoRepository } from "../../domain/repositories/todo-repository.interface";
import { Result, err } from "../../shared/result";
import { TodoResponseDto } from "../dtos/todo.dto";
import { toTodoResponseDto } from "../dtos/todo.mapper";

export class ListTodosUseCase {
  constructor(private readonly todoRepository: TodoRepository) {}

  async execute(): Promise<Result<TodoResponseDto[], string>> {
    const result = await this.todoRepository.findAll();

    if (!result.ok) {
      return err(result.error);
    }

    return { ok: true, value: result.value.map(toTodoResponseDto) };
  }
}
