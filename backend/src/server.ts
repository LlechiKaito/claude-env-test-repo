import { createApp } from "./app";
import { ensureTableExists } from "@infrastructure/config/setup-table";
import { env } from "@config/env";

const start = async (): Promise<void> => {
  await ensureTableExists();

  const app = createApp();

  app.listen(env.PORT, () => {
    process.stdout.write(`Backend running on port ${env.PORT}\n`);
  });
};

start();
