import { Order } from "../domain/order.entity";
import { OrderRepository } from "../domain/order.repository";

export class InMemoryOrderRepository implements OrderRepository {
  private orders: Order[] = [];

  save(order: Order): Order {
    this.orders.push(order);
    return order;
  }

  findAll(): Order[] {
    return this.orders;
  }
}
