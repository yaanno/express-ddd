import { Order } from "../domain/order.entity";
import { EmailAddress } from "../domain/value-objects/email-address.vo";
import { CreateOrderDTO } from "../dtos/create-order.dto";
import { OrderRepository } from "../domain/order.repository";
import { logger } from "../shared/logger";
import { RetrieveOrderDTO } from "../dtos/retrieve-order.dto";

/**
 * Order service
 * @param {OrderRepository} repo - The order repository
 * @returns {OrderService} The order service
 */
export class OrderService {
  private readonly serviceName = 'OrderService';
  
  /**
   * Order service constructor
   * @param {OrderRepository} repo - The order repository
   */
  constructor(private repo: OrderRepository) {}

  /**
   * Create order
   * @param {CreateOrderDTO} dto - The create order dto
   * @returns {Promise<Order>} The created order
   */
  async createOrder(dto: CreateOrderDTO): Promise<RetrieveOrderDTO> {
    const method = 'createOrder';
    logger.info(`[${this.serviceName}.${method}] Creating order for user`, { 
      userId: dto.userId,
      productCount: dto.productIds.length 
    });

    try {
      const orderId = Math.random().toString(36).substring(2);
      logger.debug(`[${this.serviceName}.${method}] Generated order ID`, { 
        orderId 
      });
      
      const order = new Order(
        orderId,
        dto.userId,
        dto.productIds,
        new Date()
      );

      logger.debug(`[${this.serviceName}.${method}] Saving order to repository`);
      const savedOrder = await this.repo.save(order);
      
      logger.info(`[${this.serviceName}.${method}] Order created successfully`, { 
        orderId: savedOrder.id,
        userId: savedOrder.userId
      });
      
      return {
        orderId: savedOrder.id,
        productIds: savedOrder.productIds
      };
      
    } catch (error) {
      logger.error(`[${this.serviceName}.${method}] Failed to create order`, { 
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined,
        userId: dto.userId
      });
      throw error;
    }
  }

  /**
   * Get all orders
   * @returns {Promise<Order[]>} The list of orders
   */
  async getAllOrders(): Promise<RetrieveOrderDTO[]> {
    const method = 'getAllOrders';
    logger.debug(`[${this.serviceName}.${method}] Fetching all orders`);
    
    try {
      const orders = await this.repo.findAll();
      logger.info(`[${this.serviceName}.${method}] Retrieved orders`, { 
        count: orders.length 
      });
      return orders.map(order => ({
        orderId: order.id,
        productIds: order.productIds
      }));
      
    } catch (error) {
      logger.error(`[${this.serviceName}.${method}] Failed to fetch orders`, { 
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined
      });
      throw error;
    }
  }
}