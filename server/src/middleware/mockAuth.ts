import { NextFunction, Request, Response } from 'express';

export interface AuthedRequest extends Request {
  userId?: string;
}

export function mockAuth(req: AuthedRequest, _res: Response, next: NextFunction) {
  const header = req.headers.authorization || '';
  const token = header.replace(/^Bearer\s+/i, '');
  const headerUserId = Array.isArray(req.headers['x-user-id'])
    ? req.headers['x-user-id'][0]
    : req.headers['x-user-id'];
  req.userId = token.startsWith('mock-') ? token.slice(5) : headerUserId || 'user_me';
  next();
}
