import { Router } from "express";

import { TodoController } from "@presentation/controllers/todo.controller";
import {
  createTodoUseCase,
  listTodosUseCase,
  toggleTodoUseCase,
  deleteTodoUseCase,
} from "@container/container";

const controller = new TodoController(
  createTodoUseCase,
  listTodosUseCase,
  toggleTodoUseCase,
  deleteTodoUseCase,
);

export const todoRouter = Router();

todoRouter.post("/", controller.create);
todoRouter.get("/", controller.list);
todoRouter.patch("/:id/toggle", controller.toggle);
todoRouter.delete("/:id", controller.delete);
