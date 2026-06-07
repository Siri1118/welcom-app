import { NextFunction, Request, Response } from 'express';
import { fail } from '../utils/response.js';

export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction) {
  const message = error instanceof Error ? error.message : '服务器发生未知错误';
  return fail(res, 500, message, 50000);
}
