import { TodoId } from "../value-objects/todo-id";
import { TodoTitle } from "../value-objects/todo-title";
import { Result, ok, err } from "../../shared/result";
import { TODO_ERRORS } from "../../shared/errors/todo.errors";

export interface TodoProps {
  id: TodoId;
  title: TodoTitle;
  completed: boolean;
  createdAt: Date;
}

export class Todo {
  readonly id: TodoId;
  readonly title: TodoTitle;
  readonly completed: boolean;
  readonly createdAt: Date;

  private constructor(props: TodoProps) {
    this.id = props.id;
    this.title = props.title;
    this.completed = props.completed;
    this.createdAt = props.createdAt;
  }

  static create(titleStr: string): Result<Todo, string> {
    const titleResult = TodoTitle.create(titleStr);

    if (!titleResult.ok) {
      return err(titleResult.error);
    }

    return ok(
      new Todo({
        id: TodoId.create(),
        title: titleResult.value,
        completed: false,
        createdAt: new Date(),
      }),
    );
  }

  static reconstruct(props: {
    id: string;
    title: string;
    completed: boolean;
    createdAt: Date;
  }): Result<Todo, string> {
    const titleResult = TodoTitle.create(props.title);

    if (!titleResult.ok) {
      return err(titleResult.error);
    }

    return ok(
      new Todo({
        id: TodoId.fromString(props.id),
        title: titleResult.value,
        completed: props.completed,
        createdAt: props.createdAt,
      }),
    );
  }

  toggleCompleted(): Todo {
    return new Todo({
      id: this.id,
      title: this.title,
      completed: !this.completed,
      createdAt: this.createdAt,
    });
  }
}
