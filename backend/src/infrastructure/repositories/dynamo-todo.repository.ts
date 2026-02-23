import {
  PutCommand,
  ScanCommand,
  GetCommand,
  UpdateCommand,
  DeleteCommand,
} from "@aws-sdk/lib-dynamodb";

import { Todo } from "@domain/entities/todo";
import { TodoRepository } from "@domain/repositories/todo-repository.interface";
import { Result, success, err } from "@domain/commons/result";
import { TODO_ERRORS } from "@domain/errors/todo.errors";
import { dynamoClient, TABLE_NAME } from "@infrastructure/config/dynamodb";

export class DynamoTodoRepository implements TodoRepository {
  async save(todo: Todo): Promise<Result<Todo, string>> {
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
    return success(todo);
  }

  async findAll(): Promise<Result<Todo[], string>> {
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
      if (todoResult.success) {
        todos.push(todoResult.data);
      }
    }

    todos.sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );

    return success(todos);
  }

  async findById(id: string): Promise<Result<Todo, string>> {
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
  }

  async update(todo: Todo): Promise<Result<Todo, string>> {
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
    return success(todo);
  }

  async delete(id: string): Promise<Result<void, string>> {
    await dynamoClient.send(
      new DeleteCommand({
        TableName: TABLE_NAME,
        Key: { id },
      }),
    );
    return success(undefined);
  }
}
