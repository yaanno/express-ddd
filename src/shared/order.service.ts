import { Order } from "./order.entity";
import { CreateOrderDTO } from "./create-order.dto";
import { OrderRepository } from "./order.repository";

export class OrderService {
  constructor(private repo: OrderRepository) {}

  createOrder(dto: CreateOrderDTO): Order {
    const order = new Order(
      Math.random().toString(36).substring(2),
      dto.userId,
      dto.userEmail,
      dto.productIds,
      new Date()
    );
    return this.repo.save(order);
  }

  getAllOrders(): Order[] {
    return this.repo.findAll();
  }
}
