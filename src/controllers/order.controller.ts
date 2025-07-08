// src/controllers/order.controller.ts
import { Controller, Post, Route, Body, Get, Tags } from "tsoa";
import { CreateOrderDTO } from "../dtos/create-order.dto";
import { Order } from "../models/order.entity";
import { OrderService } from "../services/order.service";
import {
  InMemoryOrderRepository,
  OrderRepository,
} from "../repositories/order.repository";
import { validateDto } from "../shared/validate";

@Route("orders")
@Tags("Orders")
export class OrderController extends Controller {
  private repo: OrderRepository = new InMemoryOrderRepository();

  private service: OrderService = new OrderService(this.repo);

  @Post()
  public async createOrder(@Body() dto: CreateOrderDTO): Promise<Order> {
    validateDto(dto);
    this.setStatus(201); // Set HTTP status to 201 Created
    return this.service.createOrder(dto);
  }

  @Get()
  public async getOrders(): Promise<Order[]> {
    return this.service.getAllOrders();
  }
}
