import { Order } from "./order.entity";

export interface OrderRepository {
  save(order: Order): Order;
  findAll(): Order[];
}
