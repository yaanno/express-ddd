import { IsString, IsArray, ArrayNotEmpty } from "class-validator";

/**
 * @description: Create order DTO
 * @param {string} userId - The user id
 * @param {string[]} productIds - The product ids
 * @returns {CreateOrderDTO} The create order dto
 */
export class CreateOrderDTO {
  @IsString()
  userId: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  productIds: string[];

  constructor(userId: string, productIds: string[]) {
    this.userId = userId;
    this.productIds = productIds;
  }
}
