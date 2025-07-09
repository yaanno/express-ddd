import { Order } from "../domain/order.entity";
import { OrderRepository } from "../domain/order.repository";

export class InMemoryOrderRepository implements OrderRepository {
  private orders: Order[] = [];

  async save(order: Order): Promise<Order> {
    this.orders.push(order);
    return order;
  }

  async findAll(): Promise<Order[]> {
    return this.orders;
  }
}
