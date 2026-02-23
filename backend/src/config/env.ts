const requireEnv = (key: string): string => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`${key} is not set`);
  }
  return value;
};

export const env = {
  get DYNAMO_ENDPOINT(): string {
    return requireEnv("DYNAMO_ENDPOINT");
  },
  get DYNAMO_REGION(): string {
    return requireEnv("DYNAMO_REGION");
  },
  get DYNAMO_TABLE_NAME(): string {
    return requireEnv("DYNAMO_TABLE_NAME");
  },
  get PORT(): number {
    return Number(requireEnv("PORT"));
  },
};
