import { Todo } from "@domain/entities/todo";
import { TodoRepository } from "@domain/repositories/todo-repository.interface";
import { Result, err } from "@domain/commons/result";
import { TodoResponseDto } from "@application/dtos/todo.dto";
import { toTodoResponseDto } from "@application/dtos/todo.mapper";

export class CreateTodoUseCase {
  constructor(private readonly todoRepository: TodoRepository) {}

  async execute(title: string): Promise<Result<TodoResponseDto, string>> {
    const todoResult = Todo.create(title);

    if (!todoResult.success) {
      return err(todoResult.error);
    }

    const saveResult = await this.todoRepository.save(todoResult.data);

    if (!saveResult.success) {
      return err(saveResult.error);
    }

    return { success: true, data: toTodoResponseDto(saveResult.data) };
  }
}
