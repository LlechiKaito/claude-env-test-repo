import { Result, success, err } from "@domain/commons/result";
import { TODO_ERRORS } from "@domain/errors/todo.errors";
import { MAX_TITLE_LENGTH } from "@constants/validation";

export class TodoTitle {
  private constructor(private readonly value: string) {}

  static create(title: string): Result<TodoTitle, string> {
    const trimmed = title.trim();

    if (trimmed.length === 0) {
      return err(TODO_ERRORS.TITLE_EMPTY);
    }

    if (trimmed.length > MAX_TITLE_LENGTH) {
      return err(TODO_ERRORS.TITLE_TOO_LONG);
    }

    return success(new TodoTitle(trimmed));
  }

  toString(): string {
    return this.value;
  }
}
