import { Response } from 'express';

export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

export function ok<T>(res: Response, data: T, message = 'ok') {
  return res.json({ code: 0, message, data } satisfies ApiResponse<T>);
}

export function fail(res: Response, status: number, message: string, code = status) {
  return res.status(status).json({ code, message, data: null });
}
