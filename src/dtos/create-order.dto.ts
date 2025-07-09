import { IsEmail, IsString, IsArray, ArrayNotEmpty } from "class-validator";

export class CreateOrderDTO {
  @IsString({ message: "HOLD ON" })
  userId: string;

  @IsEmail()
  userEmail: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  productIds: string[];

  constructor(userId: string, userEmail: string, productIds: string[]) {
    this.userId = userId;
    this.userEmail = userEmail;
    this.productIds = productIds;
  }
}
