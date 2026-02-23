import { Todo } from "../../domain/entities/todo";
import { TodoResponseDto } from "./todo.dto";

export const toTodoResponseDto = (todo: Todo): TodoResponseDto => ({
  id: todo.id.toString(),
  title: todo.title.toString(),
  completed: todo.completed,
  createdAt: todo.createdAt.toISOString(),
});
