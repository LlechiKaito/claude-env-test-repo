import { createApp } from "./app";
import { ensureTableExists } from "./infrastructure/config/setup-table";

const PORT = process.env.PORT || 3001;

const start = async (): Promise<void> => {
  await ensureTableExists();

  const app = createApp();

  app.listen(PORT, () => {
    process.stdout.write(`Backend running on port ${PORT}\n`);
  });
};

start();
