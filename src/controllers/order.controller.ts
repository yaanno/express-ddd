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
} from "../errors/api.errors";
import { InMemoryOrderRepository } from "../infrastructure/in-memory-order.repository";

const repo: OrderRepository = new InMemoryOrderRepository();

@Route("orders")
@Tags("Orders")
export class OrderController extends Controller {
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
  @Response(409, "Conflict", { message: "Resource already exists" }) // Example for a potential conflict
  @Response(500, "Internal Server Error", {
    message: "An unexpected error occurred",
  })
  public async createOrder(@Body() dto: CreateOrderDTO): Promise<Order> {
    try {
      // Validate the DTO before processing
      validateDto(dto);
      this.setStatus(201); // Set HTTP status to 201 Created
      return await this.service.createOrder(dto);
    } catch (error) {
      if (error instanceof BadRequestError) {
        this.setStatus(400);
        throw error;
      }
      if (error instanceof ConflictError) {
        this.setStatus(409);
        throw error;
      }
      if (error instanceof InternalServerError) {
        this.setStatus(500);
        throw error;
      }
      // Fallback for unexpected errors
      this.setStatus(500);
      throw new InternalServerError();
    }
  }

  /**
   * Get all orders
   * @returns {Promise<Order[]>} List of all orders
   */
  @Response(200, "Success", [
    // Example of TSOA response definition for success
    {
      id: "1",
      userId: "123",
      productIds: ["Example Item 1"],
    },
  ])
  @Response(500, "Internal Server Error", {
    message: "An unexpected error occurred",
  })
  @Get()
  public async getOrders(): Promise<Order[]> {
    try {
      return await this.service.getAllOrders();
    } catch (error) {
      // Handle any errors that might occur during the request
      this.setStatus(500); // Set HTTP status to 500 Internal Server Error
      throw new Error("An unexpected error occurred");
    }
  }
}
