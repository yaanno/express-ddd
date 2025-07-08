export class Order {
  constructor(
    public id: string,
    public userId: string,
    public userEmail: string,
    public productIds: string[],
    public createdAt: Date
  ) {}
}
