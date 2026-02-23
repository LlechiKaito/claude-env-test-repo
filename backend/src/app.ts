import express from "express";
import cors from "cors";

import { todoRouter } from "./presentation/routes/todo.routes";
import { errorHandler } from "./presentation/middleware/error-handler";

export const createApp = (): express.Application => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use("/api/todos", todoRouter);

  app.use(errorHandler);

  return app;
};
