import { Request, Response } from "express";

import { CreateTodoUseCase } from "@application/use-cases/create-todo.use-case";
import { ListTodosUseCase } from "@application/use-cases/list-todos.use-case";
import { ToggleTodoUseCase } from "@application/use-cases/toggle-todo.use-case";
import { DeleteTodoUseCase } from "@application/use-cases/delete-todo.use-case";
import { CreateTodoRequestDto } from "@application/dtos/todo.dto";
import { TODO_ERRORS } from "@domain/errors/todo.errors";
import { HTTP_STATUS } from "@constants/http";

export class TodoController {
  constructor(
    private readonly createTodoUseCase: CreateTodoUseCase,
    private readonly listTodosUseCase: ListTodosUseCase,
    private readonly toggleTodoUseCase: ToggleTodoUseCase,
    private readonly deleteTodoUseCase: DeleteTodoUseCase,
  ) {}

  create = async (req: Request, res: Response): Promise<void> => {
    const dto = req.body as CreateTodoRequestDto;

    if (!dto.title || typeof dto.title !== "string") {
      res.status(HTTP_STATUS.BAD_REQUEST).json({ error: TODO_ERRORS.TITLE_REQUIRED });
      return;
    }

    const result = await this.createTodoUseCase.execute(dto.title);

    if (!result.success) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({ error: result.error });
      return;
    }

    res.status(HTTP_STATUS.CREATED).json(result.data);
  };

  list = async (_req: Request, res: Response): Promise<void> => {
    const result = await this.listTodosUseCase.execute();

    if (!result.success) {
      res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ error: result.error });
      return;
    }

    res.json(result.data);
  };

  toggle = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.toggleTodoUseCase.execute(id);

    if (!result.success) {
      res.status(HTTP_STATUS.NOT_FOUND).json({ error: result.error });
      return;
    }

    res.json(result.data);
  };

  delete = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.deleteTodoUseCase.execute(id);

    if (!result.success) {
      res.status(HTTP_STATUS.NOT_FOUND).json({ error: result.error });
      return;
    }

    res.status(HTTP_STATUS.NO_CONTENT).send();
  };
}
