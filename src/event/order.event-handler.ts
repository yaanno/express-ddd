import { OrderService } from "../application/order.service";
import { CreateOrderDTO } from "../dtos/create-order.dto";

export class OrderEventHandler {
  constructor(private service: OrderService) {}

  handleMessage(event: { type: string; payload: CreateOrderDTO }) {
    if (event.type === "order.created") {
      const order = this.service.createOrder(event.payload);
      console.log("Order created from event:", order);
    }
  }
}
