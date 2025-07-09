import express from "express";

import { RegisterRoutes } from "./routes";
import swaggerUi from "swagger-ui-express";
import * as swaggerDocument from "./swagger.json";
import { ApiError } from "./errors/api.errors";
import { ValidateError } from "tsoa";
import { logger } from "./shared/logger";
import { errorLogger, requestLogger } from "./middleware/request-logger.middleware";
import helmet from "helmet";
import { sanitizeInputs } from "./middleware/sanitize.middleware";
import { corsMiddleware } from "./middleware/cors.middleware";
import { securityHeaders, cspMiddleware } from "./middleware/security.middleware";

export function createApp() {
  const app = express();

  // Logging middleware
  app.use(requestLogger);

  // Body parsing middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  // Error handling middleware
  app.use(errorLogger);

  app.use(helmet());
  app.use(helmet.hidePoweredBy()); // Remove X-Powered-By header
  app.use(helmet.noSniff()); // Add X-Content-Type-Options
  app.use(helmet.frameguard({ action: 'deny' })); // Prevent clickjacking
  app.use(securityHeaders); // Our custom security headers
  app.use(cspMiddleware); // CSP should come after other security middleware

  // Enable CORS with secure defaults
  app.use(corsMiddleware);

  // Input sanitization
  app.use(sanitizeInputs);

  RegisterRoutes(app); // tsoa routes

  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

  // Error handling middleware
  app.use(((
    err: unknown,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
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
  }) as express.ErrorRequestHandler);

  return app;
}
