import { Request, Response, NextFunction } from "express";

import { HTTP_STATUS } from "@constants/http";
import { COMMON_ERRORS } from "@constants/errors";

export const errorHandler = (
  _error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ error: COMMON_ERRORS.INTERNAL_SERVER_ERROR });
};
