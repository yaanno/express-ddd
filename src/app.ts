import express from "express";
import { InMemoryOrderRepository } from "./shared/order.repository";
import { OrderService } from "./shared/order.service";
import { createOrderRouter } from "./http/order.controller";

export function createApp() {
  const app = express();
  app.use(express.json());

  // Manual DI
  const repo = new InMemoryOrderRepository();
  const service = new OrderService(repo);
  const orderRouter = createOrderRouter(service);

  app.use("/orders", orderRouter);

  return app;
}
