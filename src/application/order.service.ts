import { Order } from "../domain/order.entity";
import { EmailAddress } from "../domain/value-objects/email-address.vo";
import { CreateOrderDTO } from "../dtos/create-order.dto";
import { OrderRepository } from "../domain/order.repository";

export class OrderService {
  constructor(private repo: OrderRepository) {}

  async createOrder(dto: CreateOrderDTO): Promise<Order> {
    const order = new Order(
      Math.random().toString(36).substring(2),
      dto.userId,
      new EmailAddress(dto.userEmail),
      dto.productIds,
      new Date()
    );
    return await this.repo.save(order);
  }

  async getAllOrders(): Promise<Order[]> {
    return await this.repo.findAll();
  }
}
