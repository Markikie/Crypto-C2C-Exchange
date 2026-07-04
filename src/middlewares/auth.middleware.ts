import { Response, NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';
import { AuthRequest } from '../types/express.types';
import { TokenPayload } from '../types/jwt.types';

function isTokenPayload(payload: string | JwtPayload): payload is TokenPayload {
  return typeof payload !== 'string' && typeof payload.id === 'number';
}

export function authGuard(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Please login first' });
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Please login first' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string);

    if (!isTokenPayload(decoded)) {
      return res.status(401).json({ message: 'Token is invalid' });
    }

    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Token is invalid' });
  }
}