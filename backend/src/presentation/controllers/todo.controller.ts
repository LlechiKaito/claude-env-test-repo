import { Request, Response } from "express";
import { CreateTodoUseCase } from "../../application/use-cases/create-todo.use-case";
import { ListTodosUseCase } from "../../application/use-cases/list-todos.use-case";
import { ToggleTodoUseCase } from "../../application/use-cases/toggle-todo.use-case";
import { DeleteTodoUseCase } from "../../application/use-cases/delete-todo.use-case";
import { CreateTodoRequestDto } from "../../application/dtos/todo.dto";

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
      res.status(400).json({ error: "title is required" });
      return;
    }

    const result = await this.createTodoUseCase.execute(dto.title);

    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }

    res.status(201).json(result.value);
  };

  list = async (_req: Request, res: Response): Promise<void> => {
    const result = await this.listTodosUseCase.execute();

    if (!result.ok) {
      res.status(500).json({ error: result.error });
      return;
    }

    res.json(result.value);
  };

  toggle = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.toggleTodoUseCase.execute(id);

    if (!result.ok) {
      res.status(404).json({ error: result.error });
      return;
    }

    res.json(result.value);
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.deleteTodoUseCase.execute(id);

    if (!result.ok) {
      res.status(404).json({ error: result.error });
      return;
    }

    res.status(204).send();
  };
}
