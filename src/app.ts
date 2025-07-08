import express from "express";
import { InMemoryOrderRepository } from "./repositories/order.repository";
import { OrderService } from "./services/order.service";
import { RegisterRoutes } from "../dist/routes";
import swaggerUi from "swagger-ui-express";
import * as swaggerDocument from "../dist/swagger.json";

export function createApp() {
  const app = express();
  app.use(express.json());

  RegisterRoutes(app); // tsoa routes

  // Manual DI
  // const repo = new InMemoryOrderRepository();
  // const service = new OrderService(repo);
  // const orderRouter = createOrderRouter(service);

  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

  return app;
}
