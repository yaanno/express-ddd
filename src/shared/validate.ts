import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { Request, Response, NextFunction } from "express";
import { BadRequestError } from "../errors/api.errors";

/**
 * Validate dto
 * @param {any} dtoClass - The dto class
 * @returns {Function} The validate dto function
 */
export function validateDto(dtoClass: any) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const instance = plainToInstance(dtoClass, req.body);
    const errors = await validate(instance);

    if (errors.length > 0) {
      const messages = errors.map((err) => ({
        property: err.property,
        constraints: err.constraints,
      }));
      console.log(messages);
      throw new BadRequestError();
    }

    req.body = instance; // validated and transformed
    next();
  };
}
