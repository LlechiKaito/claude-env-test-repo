import { TodoRepository } from "../../domain/repositories/todo-repository.interface";
import { Result, err } from "../../shared/result";

export class DeleteTodoUseCase {
  constructor(private readonly todoRepository: TodoRepository) {}

  async execute(id: string): Promise<Result<void, string>> {
    const findResult = await this.todoRepository.findById(id);

    if (!findResult.ok) {
      return err(findResult.error);
    }

    return this.todoRepository.delete(id);
  }
}
