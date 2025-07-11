import { IsString, IsArray } from "class-validator";

/**
 * @description: Retrieve order DTO
 * @param {string} orderId - The order id
 * @param {string[]} productIds - The product ids
 * @returns {RetrieveOrderDTO} The retrieve order dto
 */
export class RetrieveOrderDTO {
  @IsString()
  orderId: string;

  @IsArray()
  @IsString({ each: true })
  productIds: string[];

  constructor(orderId: string, productIds: string[]) {
    this.orderId = orderId;
    this.productIds = productIds;
  }
}
