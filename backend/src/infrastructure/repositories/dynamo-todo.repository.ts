import {
  PutCommand,
  ScanCommand,
  GetCommand,
  UpdateCommand,
  DeleteCommand,
} from "@aws-sdk/lib-dynamodb";

import { Todo } from "../../domain/entities/todo";
import { TodoRepository } from "../../domain/repositories/todo-repository.interface";
import { Result, ok, err } from "../../shared/result";
import { TODO_ERRORS } from "../../shared/errors/todo.errors";
import { dynamoClient, TABLE_NAME } from "../config/dynamodb";

export class DynamoTodoRepository implements TodoRepository {
  async save(todo: Todo): Promise<Result<Todo, string>> {
    try {
      await dynamoClient.send(
        new PutCommand({
          TableName: TABLE_NAME,
          Item: {
            id: todo.id.toString(),
            title: todo.title.toString(),
            completed: todo.completed,
            createdAt: todo.createdAt.toISOString(),
          },
        }),
      );
      return ok(todo);
    } catch {
      return err(TODO_ERRORS.CREATE_FAILED);
    }
  }

  async findAll(): Promise<Result<Todo[], string>> {
    try {
      const result = await dynamoClient.send(
        new ScanCommand({ TableName: TABLE_NAME }),
      );

      const todos: Todo[] = [];
      for (const item of result.Items ?? []) {
        const todoResult = Todo.reconstruct({
          id: item.id as string,
          title: item.title as string,
          completed: item.completed as boolean,
          createdAt: new Date(item.createdAt as string),
        });
        if (todoResult.ok) {
          todos.push(todoResult.value);
        }
      }

      todos.sort(
        (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
      );

      return ok(todos);
    } catch {
      return err(TODO_ERRORS.LIST_FAILED);
    }
  }

  async findById(id: string): Promise<Result<Todo, string>> {
    try {
      const result = await dynamoClient.send(
        new GetCommand({
          TableName: TABLE_NAME,
          Key: { id },
        }),
      );

      if (!result.Item) {
        return err(TODO_ERRORS.NOT_FOUND);
      }

      return Todo.reconstruct({
        id: result.Item.id as string,
        title: result.Item.title as string,
        completed: result.Item.completed as boolean,
        createdAt: new Date(result.Item.createdAt as string),
      });
    } catch {
      return err(TODO_ERRORS.NOT_FOUND);
    }
  }

  async update(todo: Todo): Promise<Result<Todo, string>> {
    try {
      await dynamoClient.send(
        new UpdateCommand({
          TableName: TABLE_NAME,
          Key: { id: todo.id.toString() },
          UpdateExpression: "SET completed = :completed",
          ExpressionAttributeValues: {
            ":completed": todo.completed,
          },
        }),
      );
      return ok(todo);
    } catch {
      return err(TODO_ERRORS.UPDATE_FAILED);
    }
  }

  async delete(id: string): Promise<Result<void, string>> {
    try {
      await dynamoClient.send(
        new DeleteCommand({
          TableName: TABLE_NAME,
          Key: { id },
        }),
      );
      return ok(undefined);
    } catch {
      return err(TODO_ERRORS.DELETE_FAILED);
    }
  }
}
