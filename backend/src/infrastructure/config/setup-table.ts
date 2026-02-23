import {
  CreateTableCommand,
  DescribeTableCommand,
  DynamoDBClient,
} from "@aws-sdk/client-dynamodb";
import { TABLE_NAME } from "./dynamodb";

const rawClient = new DynamoDBClient({
  endpoint: process.env.DYNAMO_ENDPOINT || "http://localhost:8000",
  region: process.env.DYNAMO_REGION || "ap-northeast-1",
  credentials: {
    accessKeyId: "dummy",
    secretAccessKey: "dummy",
  },
});

const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

const waitForDynamo = async (maxRetries: number): Promise<void> => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      await rawClient.send(
        new DescribeTableCommand({ TableName: "__health__" }),
      );
      return;
    } catch (e: unknown) {
      const error = e as { name?: string };
      if (error.name === "ResourceNotFoundException") {
        return;
      }
      await sleep(1000);
    }
  }
};

export const ensureTableExists = async (): Promise<void> => {
  await waitForDynamo(10);

  try {
    await rawClient.send(
      new DescribeTableCommand({ TableName: TABLE_NAME }),
    );
  } catch {
    await rawClient.send(
      new CreateTableCommand({
        TableName: TABLE_NAME,
        KeySchema: [{ AttributeName: "id", KeyType: "HASH" }],
        AttributeDefinitions: [
          { AttributeName: "id", AttributeType: "S" },
        ],
        BillingMode: "PAY_PER_REQUEST",
      }),
    );
  }
};
