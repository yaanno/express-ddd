import express, { Request, Response } from "express";
import { OrderService } from "../shared/order.service";
import { CreateOrderDTO } from "../shared/create-order.dto";

export function createOrderRouter(orderService: OrderService) {
  const router = express.Router();

  router.post("/", (req: Request, res: Response) => {
    const { userId, userEmail, productIds } = req.body;
    const dto = new CreateOrderDTO(userId, userEmail, productIds);
    const order = orderService.createOrder(dto);
    res.status(201).json(order);
  });

  router.get("/", (_req: Request, res: Response) => {
    console.log("Fetching all orders");
    const orders = orderService.getAllOrders();
    res.json(orders);
  });

  return router;
}
