import { DynamoTodoRepository } from "../infrastructure/repositories/dynamo-todo.repository";
import { CreateTodoUseCase } from "../application/use-cases/create-todo.use-case";
import { ListTodosUseCase } from "../application/use-cases/list-todos.use-case";
import { ToggleTodoUseCase } from "../application/use-cases/toggle-todo.use-case";
import { DeleteTodoUseCase } from "../application/use-cases/delete-todo.use-case";

const todoRepository = new DynamoTodoRepository();

export const createTodoUseCase = new CreateTodoUseCase(todoRepository);
export const listTodosUseCase = new ListTodosUseCase(todoRepository);
export const toggleTodoUseCase = new ToggleTodoUseCase(todoRepository);
export const deleteTodoUseCase = new DeleteTodoUseCase(todoRepository);
