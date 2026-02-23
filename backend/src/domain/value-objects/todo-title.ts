import { Result, ok, err } from "../../shared/result";
import { TODO_ERRORS } from "../../shared/errors/todo.errors";

const MAX_LENGTH = 100;

export class TodoTitle {
  private constructor(private readonly value: string) {}

  static create(title: string): Result<TodoTitle, string> {
    const trimmed = title.trim();

    if (trimmed.length === 0) {
      return err(TODO_ERRORS.TITLE_EMPTY);
    }

    if (trimmed.length > MAX_LENGTH) {
      return err(TODO_ERRORS.TITLE_TOO_LONG);
    }

    return ok(new TodoTitle(trimmed));
  }

  toString(): string {
    return this.value;
  }
}
