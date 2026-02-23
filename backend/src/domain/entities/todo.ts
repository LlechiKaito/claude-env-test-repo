import { TodoId } from "@domain/value-objects/todo-id";
import { TodoTitle } from "@domain/value-objects/todo-title";
import { Result, success, err } from "@domain/commons/result";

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

    if (!titleResult.success) {
      return err(titleResult.error);
    }

    return success(
      new Todo({
        id: TodoId.create(),
        title: titleResult.data,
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

    if (!titleResult.success) {
      return err(titleResult.error);
    }

    return success(
      new Todo({
        id: TodoId.fromString(props.id),
        title: titleResult.data,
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
