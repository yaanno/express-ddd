import { EmailAddress } from "./value-objects/email-address.vo";

/**
 * @description: Order entity
 * @param {string} id - The order id
 * @param {string} userId - The user id
 * @param {EmailAddress} userEmail - The user email
 * @param {string[]} productIds - The product ids
 * @param {Date} createdAt - The created at date
 * @returns {Order} The order
 */
export class Order {
  constructor(
    public id: string,
    public userId: string,
    public userEmail: EmailAddress,
    public productIds: string[],
    public createdAt: Date
  ) {}
}
