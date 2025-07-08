import express from "express";

import { RegisterRoutes } from "./routes";
import swaggerUi from "swagger-ui-express";
import * as swaggerDocument from "./swagger.json";

export function createApp() {
  const app = express();
  app.use(express.json());

  RegisterRoutes(app); // tsoa routes

  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

  return app;
}
