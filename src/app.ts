import express from "express";

import { RegisterRoutes } from "./routes";
import swaggerUi from "swagger-ui-express";
import * as swaggerDocument from "./swagger.json";
import { requestLogger } from "./middleware/request-logger.middleware";
import helmet from "helmet";
import { sanitizeInputs } from "./middleware/sanitize.middleware";
import { corsMiddleware } from "./middleware/cors.middleware";
import {
  securityHeaders,
  cspMiddleware,
} from "./middleware/security.middleware";
import { errorHandler } from "./middleware/error-handling.middleware";

/**
 * Create express app
 */
export function createApp() {
  const app = express();

  /**
   * Request logger middleware
   */
  app.use(requestLogger);

  /**
   * Body parsing middleware
   */
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  /**
   * Security middlewares
   */
  app.use(helmet());
  app.use(helmet.hidePoweredBy()); // Remove X-Powered-By header
  app.use(helmet.noSniff()); // Add X-Content-Type-Options
  app.use(helmet.frameguard({ action: "deny" })); // Prevent clickjacking
  app.use(securityHeaders); // Our custom security headers
  app.use(cspMiddleware); // CSP should come after other security middleware

  /**
   * Enable CORS with secure defaults
   */
  app.use(corsMiddleware);

  /**
   * Input sanitization
   */
  app.use(sanitizeInputs);

  /**
   * Register routes
   */
  RegisterRoutes(app); // tsoa routes

  /**
   * Swagger documentation
   */
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

  /**
   * Error handling middleware
   */
  app.use(errorHandler);

  return app;
}
