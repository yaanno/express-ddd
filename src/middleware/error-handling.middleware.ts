import express from 'express';
import { logger } from '../shared/logger';
import { ApiError } from '../errors/api.errors';
import { ValidateError } from 'tsoa';

/**
 * Error handler middleware
 * @param {unknown} err - The error object
 * @param {express.Request} _req - The request object
 * @param {express.Response} res - The response object
 * @param {express.NextFunction} _next - The next function
 */
export const errorHandler = ((
    err: unknown,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ): express.Response | void => {
    // Log the error for debugging purposes
    logger.error('App error', { error: err });
    if (err instanceof ApiError) {
      // Handle your custom API errors
      return res.status(err.statusCode).json({
        message: err.message,
        details: err.details,
      });
    }

    if (err instanceof ValidateError) {
      logger.error('Validation error', { error: err });
      return res.status((err as any).status).json({
        message: err.message,
        details: (err as any).fields,
      });
    }

    // Fallback for any other unhandled errors
    logger.error('Unhandled error', { error: err });
    return res.status(500).json({
      message: "An unexpected error occurred.",
    });
  }) as express.ErrorRequestHandler;