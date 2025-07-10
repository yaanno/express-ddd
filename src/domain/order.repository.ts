import { Order } from "./order.entity";

/**
 * @description: Order repository interface
 * @param {Order} order - The order to save
 * @returns {Promise<Order>} The saved order
 */
export interface OrderRepository {
  save(order: Order): Promise<Order>;
  findAll(): Promise<Order[]>;
}
