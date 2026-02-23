import { TodoRepository } from "@domain/repositories/todo-repository.interface";
import { Result, err } from "@domain/commons/result";
import { TodoResponseDto } from "@application/dtos/todo.dto";
import { toTodoResponseDto } from "@application/dtos/todo.mapper";

export class ToggleTodoUseCase {
  constructor(private readonly todoRepository: TodoRepository) {}

  async execute(id: string): Promise<Result<TodoResponseDto, string>> {
    const findResult = await this.todoRepository.findById(id);

    if (!findResult.success) {
      return err(findResult.error);
    }

    const toggled = findResult.data.toggleCompleted();
    const updateResult = await this.todoRepository.update(toggled);

    if (!updateResult.success) {
      return err(updateResult.error);
    }

    return { success: true, data: toTodoResponseDto(updateResult.data) };
  }
}
