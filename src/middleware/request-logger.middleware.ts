import { Request, Response, NextFunction } from 'express';
import { logger } from '../shared/logger';

export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const start = Date.now();
  const { method, originalUrl, body, query, params, headers } = req;

  // Log the incoming request
  logger.info('Incoming Request', {
    method,
    url: originalUrl,
    body,
    query,
    params,
    headers: {
      'user-agent': headers['user-agent'],
      'content-type': headers['content-type'],
    },
  });

  // Capture response finish event
  res.on('finish', () => {
    const duration = Date.now() - start;
    const { statusCode } = res;

    // Log the response
    logger.info('Request Completed', {
      method,
      url: originalUrl,
      statusCode,
      duration: `${duration}ms`,
    });
  });

  next();
};

// Error logging middleware
export const errorLogger = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  logger.error('Error occurred', {
    error: {
      message: err.message,
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    },
    request: {
      method: req.method,
      url: req.originalUrl,
      body: req.body,
      query: req.query,
      params: req.params,
    },
  });

  next(err);
};
