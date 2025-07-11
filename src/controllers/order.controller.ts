// src/controllers/order.controller.ts
import { Controller, Post, Route, Body, Get, Tags, Response } from "tsoa";
import { CreateOrderDTO } from "../dtos/create-order.dto";
import { Order } from "../domain/order.entity";
import { OrderService } from "../application/order.service";
import { OrderRepository } from "../domain/order.repository";
import { validateDto } from "../shared/validate";
import {
  BadRequestError,
  ConflictError,
  InternalServerError,
  ApiError,
} from "../errors/api.errors";
import { InMemoryOrderRepository } from "../infrastructure/in-memory-order.repository";
import { logger } from "../shared/logger";
import { RetrieveOrderDTO } from "../dtos/retrieve-order.dto";

const repo: OrderRepository = new InMemoryOrderRepository();

@Route("orders")
@Tags("Orders")
export class OrderController extends Controller {
  /**
   * @description: Order service
   * @param {OrderRepository} repo - The order repository
   * @returns {OrderService} The order service
   */
  private service: OrderService = new OrderService(repo);

  @Post()
  @Response(201, "Created", {
    id: "1",
    userId: "123",
    productIds: ["Example Item 1"],
  })
  @Response(400, "Bad Request", {
    message: "Invalid input data",
    details: { field: "error" },
  })
  @Response(409, "Conflict", { message: "Resource already exists" })
  @Response(500, "Internal Server Error", {
    message: "An unexpected error occurred",
  })
  /**
   * @description: Create order
   * @param {CreateOrderDTO} dto - The create order dto
   * @returns {Promise<Order>} The created order
   */
  public async createOrder(@Body() dto: CreateOrderDTO): Promise<RetrieveOrderDTO> {
    const method = 'createOrder';
    logger.info(`[${method}] Creating new order`, { userId: dto.userId, productCount: dto.productIds.length });
    
    try {
      // Validate the DTO before processing
      logger.debug(`[${method}] Validating DTO`);
      validateDto(dto);
      
      this.setStatus(201); // Set HTTP status to 201 Created
      
      logger.debug(`[${method}] Creating order in service`);
      const order = await this.service.createOrder(dto);
      
      logger.info(`[${method}] Order created successfully`, { orderId: order.orderId });
      return order;
      
    } catch (error) {
      if (error instanceof BadRequestError) {
        logger.warn(`[${method}] Bad request`, { error: error.message, details: error.details });
        this.setStatus(400);
        throw error;
      }
      
      if (error instanceof ConflictError) {
        logger.warn(`[${method}] Conflict`, { error: error.message });
        this.setStatus(409);
        throw error;
      }
      
      // Log unexpected errors
      logger.error(`[${method}] Internal server error`, { 
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined 
      });
      
      throw new InternalServerError('Failed to create order');
    }
  }

  @Get()
  @Response(200, "Success")
  @Response(500, "Internal Server Error", {
    message: "An unexpected error occurred",
  })
  /**
   * @description: Get orders
   * @returns {Promise<Order[]>} The list of orders
   */
  public async getOrders(): Promise<RetrieveOrderDTO[]> {
    const method = 'getOrders';
    logger.info(`[${method}] Fetching all orders`);
    
    try {
      const orders = await this.service.getAllOrders();
      logger.debug(`[${method}] Retrieved ${orders.length} orders`);
      return orders;
      
    } catch (error) {
      logger.error(`[${method}] Failed to fetch orders`, { 
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined 
      });
      
      throw new InternalServerError('Failed to fetch orders');
    }
  }
}