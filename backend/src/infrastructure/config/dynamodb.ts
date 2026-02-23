import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

import { env } from "@config/env";

const client = new DynamoDBClient({
  endpoint: env.DYNAMO_ENDPOINT,
  region: env.DYNAMO_REGION,
  credentials: {
    accessKeyId: "dummy",
    secretAccessKey: "dummy",
  },
});

export const dynamoClient = DynamoDBDocumentClient.from(client);
export const dynamoRawClient = client;
export const TABLE_NAME = env.DYNAMO_TABLE_NAME;
