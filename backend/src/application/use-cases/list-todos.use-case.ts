import { TodoRepository } from "@domain/repositories/todo-repository.interface";
import { Result, err } from "@domain/commons/result";
import { TodoResponseDto } from "@application/dtos/todo.dto";
import { toTodoResponseDto } from "@application/dtos/todo.mapper";

export class ListTodosUseCase {
  constructor(private readonly todoRepository: TodoRepository) {}

  async execute(): Promise<Result<TodoResponseDto[], string>> {
    const result = await this.todoRepository.findAll();

    if (!result.success) {
      return err(result.error);
    }

    return { success: true, data: result.data.map(toTodoResponseDto) };
  }
}
