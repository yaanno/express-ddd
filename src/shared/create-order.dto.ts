export class CreateOrderDTO {
  constructor(
    public userId: string,
    public userEmail: string,
    public productIds: string[]
  ) {}
}
