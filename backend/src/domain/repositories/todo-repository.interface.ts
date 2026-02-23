import { Todo } from "../entities/todo";
import { Result } from "../../shared/result";

export interface TodoRepository {
  save(todo: Todo): Promise<Result<Todo, string>>;
  findAll(): Promise<Result<Todo[], string>>;
  findById(id: string): Promise<Result<Todo, string>>;
  update(todo: Todo): Promise<Result<Todo, string>>;
  delete(id: string): Promise<Result<void, string>>;
}
