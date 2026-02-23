import {
  CreateTableCommand,
  DescribeTableCommand,
} from "@aws-sdk/client-dynamodb";

import { dynamoRawClient, TABLE_NAME } from "./dynamodb";

const HEALTH_CHECK_MAX_RETRIES = 10;
const HEALTH_CHECK_INTERVAL_MS = 1000;

const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

const waitForDynamo = async (): Promise<void> => {
  for (let i = 0; i < HEALTH_CHECK_MAX_RETRIES; i++) {
    try {
      await dynamoRawClient.send(
        new DescribeTableCommand({ TableName: "__health__" }),
      );
      return;
    } catch (e: unknown) {
      const error = e as { name?: string };
      if (error.name === "ResourceNotFoundException") {
        return;
      }
      await sleep(HEALTH_CHECK_INTERVAL_MS);
    }
  }
};

export const ensureTableExists = async (): Promise<void> => {
  await waitForDynamo();

  try {
    await dynamoRawClient.send(
      new DescribeTableCommand({ TableName: TABLE_NAME }),
    );
  } catch {
    await dynamoRawClient.send(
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
