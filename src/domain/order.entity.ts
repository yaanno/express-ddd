/**
 * @description: Order entity
 * @param {string} id - The order id
 * @param {string} userId - The user id
 * @param {string[]} productIds - The product ids
 * @param {Date} createdAt - The created at date
 * @returns {Order} The order
 */
export class Order {
  constructor(
    public id: string,
    public userId: string,
    public productIds: string[],
    public createdAt: Date
  ) {}
}
