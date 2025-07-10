import { Order } from "../domain/order.entity";
import { OrderRepository } from "../domain/order.repository";
import { logger } from "../shared/logger";

/**
 * @description: In-memory order repository
 * @param {Order} order - The order to save
 * @returns {Promise<Order>} The saved order
 */
export class InMemoryOrderRepository implements OrderRepository {
  private readonly repositoryName = 'InMemoryOrderRepository';
  private orders: Order[] = [];

  /**
   * @description: Save an order
   * @param {Order} order - The order to save
   * @returns {Promise<Order>} The saved order
   */
  async save(order: Order): Promise<Order> {
    const method = 'save';
    logger.debug(`[${this.repositoryName}.${method}] Saving order`, { 
      orderId: order.id,
      userId: order.userId 
    });

    try {
      this.orders.push(order);
      logger.info(`[${this.repositoryName}.${method}] Order saved successfully`, { 
        orderId: order.id,
        totalOrders: this.orders.length 
      });
      
      return order;
    } catch (error) {
      logger.error(`[${this.repositoryName}.${method}] Failed to save order`, { 
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined,
        orderId: order.id
      });
      throw error;
    }
  }

  /**
   * @description: Find all orders
   * @returns {Promise<Order[]>} The list of orders
   */
  async findAll(): Promise<Order[]> {
    const method = 'findAll';
    logger.debug(`[${this.repositoryName}.${method}] Fetching all orders`);
    
    try {
      const orderCount = this.orders.length;
      logger.info(`[${this.repositoryName}.${method}] Found ${orderCount} orders`);
      
      // Return a copy of the array to prevent external modifications
      return [...this.orders];
    } catch (error) {
      logger.error(`[${this.repositoryName}.${method}] Failed to fetch orders`, { 
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined
      });
      throw error;
    }
  }
}