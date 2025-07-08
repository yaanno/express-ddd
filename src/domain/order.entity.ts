import { EmailAddress } from "./value-objects/email-address.vo";

export class Order {
  constructor(
    public id: string,
    public userId: string,
    public userEmail: EmailAddress,
    public productIds: string[],
    public createdAt: Date
  ) {}
}
