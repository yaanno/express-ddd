import { Order } from "../domain/order.entity";
import { EmailAddress } from "../domain/value-objects/email-address.vo";
import { CreateOrderDTO } from "../dtos/create-order.dto";
import { OrderRepository } from "../repositories/order.repository";

export class OrderService {
  constructor(private repo: OrderRepository) {}

  createOrder(dto: CreateOrderDTO): Order {
    const order = new Order(
      Math.random().toString(36).substring(2),
      dto.userId,
      new EmailAddress(dto.userEmail),
      dto.productIds,
      new Date()
    );
    return this.repo.save(order);
  }

  getAllOrders(): Order[] {
    return this.repo.findAll();
  }
}
