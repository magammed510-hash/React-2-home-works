import { Request, Response, NextFunction } from 'express';
import { ZodTypeAny } from 'zod';
import { AppError } from '../utils/AppError';

export const validateBody =
  (schema: ZodTypeAny) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const message = result.error.issues
        .map((elem) => `${elem.path.join('.') || 'body'}: ${elem.message}`)
        .join('; ');
      throw new AppError(message || 'Validation failed', 422);
    }
    req.body = result.data;
    next();
  };
