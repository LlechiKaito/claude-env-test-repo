import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import supertest from "supertest";
import {
  DynamoDBClient,
  CreateTableCommand,
  DeleteTableCommand,
  DescribeTableCommand,
} from "@aws-sdk/client-dynamodb";
import type { Application } from "express";

const DYNAMO_ENDPOINT = "http://dynamodb-test:8000";
const TABLE_NAME = "TodosTest";

const dynamoRawClient = new DynamoDBClient({
  endpoint: DYNAMO_ENDPOINT,
  region: "ap-northeast-1",
  credentials: { accessKeyId: "dummy", secretAccessKey: "dummy" },
});

const ensureCleanTable = async () => {
  try {
    await dynamoRawClient.send(
      new DescribeTableCommand({ TableName: TABLE_NAME }),
    );
    await dynamoRawClient.send(
      new DeleteTableCommand({ TableName: TABLE_NAME }),
    );
  } catch {
    // table doesn't exist
  }
  await dynamoRawClient.send(
    new CreateTableCommand({
      TableName: TABLE_NAME,
      KeySchema: [{ AttributeName: "id", KeyType: "HASH" }],
      AttributeDefinitions: [{ AttributeName: "id", AttributeType: "S" }],
      BillingMode: "PAY_PER_REQUEST",
    }),
  );
};

let app: Application;

describe("Todo API", () => {
  beforeAll(async () => {
    process.env.DYNAMO_ENDPOINT = DYNAMO_ENDPOINT;
    process.env.DYNAMO_REGION = "ap-northeast-1";
    process.env.DYNAMO_TABLE_NAME = TABLE_NAME;

    const mod = await import("../../backend/src/app");
    app = mod.createApp();

    await ensureCleanTable();
  });

  beforeEach(async () => {
    await ensureCleanTable();
  });

  afterAll(async () => {
    try {
      await dynamoRawClient.send(
        new DeleteTableCommand({ TableName: TABLE_NAME }),
      );
    } catch {
      // ignore
    }
  });

  describe("POST /api/todos", () => {
    it("should create a todo and return 201", async () => {
      const res = await supertest(app)
        .post("/api/todos")
        .send({ title: "Integration test todo" });

      expect(res.status).toBe(201);
      expect(res.body.title).toBe("Integration test todo");
      expect(res.body.completed).toBe(false);
      expect(res.body.id).toBeDefined();
      expect(res.body.createdAt).toBeDefined();
    });

    it("should return 400 when title is empty", async () => {
      const res = await supertest(app)
        .post("/api/todos")
        .send({ title: "" });

      expect(res.status).toBe(400);
      expect(res.body.error).toBeDefined();
    });

    it("should return 400 when title is missing", async () => {
      const res = await supertest(app)
        .post("/api/todos")
        .send({});

      expect(res.status).toBe(400);
      expect(res.body.error).toBeDefined();
    });
  });

  describe("GET /api/todos", () => {
    it("should return empty array when no todos exist", async () => {
      const res = await supertest(app).get("/api/todos");

      expect(res.status).toBe(200);
      expect(res.body).toEqual([]);
    });

    it("should return all todos", async () => {
      await supertest(app).post("/api/todos").send({ title: "Todo 1" });
      await supertest(app).post("/api/todos").send({ title: "Todo 2" });

      const res = await supertest(app).get("/api/todos");

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(2);
    });
  });

  describe("PATCH /api/todos/:id/toggle", () => {
    it("should toggle todo completed status", async () => {
      const createRes = await supertest(app)
        .post("/api/todos")
        .send({ title: "Toggle me" });
      const id = createRes.body.id;

      const toggleRes = await supertest(app)
        .patch(`/api/todos/${id}/toggle`);

      expect(toggleRes.status).toBe(200);
      expect(toggleRes.body.completed).toBe(true);
    });

    it("should return 404 for nonexistent todo", async () => {
      const res = await supertest(app)
        .patch("/api/todos/nonexistent-id/toggle");

      expect(res.status).toBe(404);
    });
  });

  describe("DELETE /api/todos/:id", () => {
    it("should delete a todo and return 204", async () => {
      const createRes = await supertest(app)
        .post("/api/todos")
        .send({ title: "Delete me" });
      const id = createRes.body.id;

      const deleteRes = await supertest(app).delete(`/api/todos/${id}`);

      expect(deleteRes.status).toBe(204);

      const listRes = await supertest(app).get("/api/todos");
      expect(listRes.body).toHaveLength(0);
    });

    it("should return 404 for nonexistent todo", async () => {
      const res = await supertest(app).delete("/api/todos/nonexistent-id");

      expect(res.status).toBe(404);
    });
  });
});
