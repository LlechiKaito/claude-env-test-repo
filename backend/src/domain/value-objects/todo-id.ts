import { v4 as uuidv4 } from "uuid";

export class TodoId {
  private constructor(private readonly value: string) {}

  static create(): TodoId {
    return new TodoId(uuidv4());
  }

  static fromString(id: string): TodoId {
    return new TodoId(id);
  }

  toString(): string {
    return this.value;
  }

  equals(other: TodoId): boolean {
    return this.value === other.value;
  }
}
