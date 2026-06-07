import { NextFunction, Request, Response } from 'express';

export interface AuthedRequest extends Request {
  userId?: string;
}

export function mockAuth(req: AuthedRequest, _res: Response, next: NextFunction) {
  const header = req.header('authorization') || '';
  const token = header.replace(/^Bearer\s+/i, '');
  req.userId = token.startsWith('mock-') ? token.slice(5) : req.header('x-user-id') || 'user_me';
  next();
}
