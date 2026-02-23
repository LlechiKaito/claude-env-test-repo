import { TodoRepository } from "../../domain/repositories/todo-repository.interface";
import { Result, err } from "../../shared/result";
import { TodoResponseDto } from "../dtos/todo.dto";
import { toTodoResponseDto } from "../dtos/todo.mapper";

export class ToggleTodoUseCase {
  constructor(private readonly todoRepository: TodoRepository) {}

  async execute(id: string): Promise<Result<TodoResponseDto, string>> {
    const findResult = await this.todoRepository.findById(id);

    if (!findResult.ok) {
      return err(findResult.error);
    }

    const toggled = findResult.value.toggleCompleted();
    const updateResult = await this.todoRepository.update(toggled);

    if (!updateResult.ok) {
      return err(updateResult.error);
    }

    return { ok: true, value: toTodoResponseDto(updateResult.value) };
  }
}
