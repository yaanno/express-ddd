import { Order } from "../models/order.entity";

export interface OrderRepository {
  save(order: Order): Order;
  findAll(): Order[];
}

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
