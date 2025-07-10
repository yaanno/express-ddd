import { Request, Response, NextFunction } from 'express';
import { logger } from '../shared/logger';

/**
 * @description: Request logger middleware
 * @param {Request} req - The request object
 * @param {Response} res - The response object
 * @param {NextFunction} next - The next function
 */
export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const start = Date.now();
  const { method, originalUrl, body, query, params, headers } = req;

  /**
   * @description: Log the incoming request
   */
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

  /**
   * @description: Capture response finish event
   */
  res.on('finish', () => {
    const duration = Date.now() - start;
    const { statusCode } = res;

    /**
     * @description: Log the response
     */
    logger.info('Request Completed', {
      method,
      url: originalUrl,
      statusCode,
      duration: `${duration}ms`,
    });
  });

  next();
};

/**
 * @description: Error logging middleware
 * @param {Error} err - The error object
 * @param {Request} req - The request object
 * @param {Response} res - The response object
 * @param {NextFunction} next - The next function
 */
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
