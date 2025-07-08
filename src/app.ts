import express from "express";

import { RegisterRoutes } from "./routes";
import swaggerUi from "swagger-ui-express";
import * as swaggerDocument from "./swagger.json";
import { ApiError } from "./errors/api.errors";

export function createApp() {
  const app = express();
  app.use(express.json());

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
    // console.error("Error occurred:", err);
    if (err instanceof ApiError) {
      // Handle your custom API errors
      return res.status(err.statusCode).json({
        message: err.message,
        details: err.details,
      });
    }

    // Handle TSOA validation errors (if you use TSOA's validation)
    // This is a simplified example; TSOA's generated routes.ts usually has a more robust one
    if (err && typeof err === "object" && "status" in err && "fields" in err) {
      return res.status((err as any).status).json({
        message: "Validation failed",
        details: (err as any).fields,
      });
    }

    // Fallback for any other unhandled errors
    console.error("Unhandled error:", err);
    return res.status(500).json({
      message: "An unexpected error occurred.",
    });
  }) as express.ErrorRequestHandler);

  return app;
}
