import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({
  endpoint: process.env.DYNAMO_ENDPOINT || "http://localhost:8000",
  region: process.env.DYNAMO_REGION || "ap-northeast-1",
  credentials: {
    accessKeyId: "dummy",
    secretAccessKey: "dummy",
  },
});

export const dynamoClient = DynamoDBDocumentClient.from(client);
export const TABLE_NAME = process.env.DYNAMO_TABLE_NAME || "Todos";
