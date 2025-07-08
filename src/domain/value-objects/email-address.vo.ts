import { BadRequestError } from "../../errors/api.errors";

export class EmailAddress {
  private readonly value: string;

  constructor(email: string) {
    if (!EmailAddress.isValid(email)) {
      throw new BadRequestError("Invalid email address");
    }
    this.value = email;
  }

  public getValue(): string {
    return this.value;
  }

  public equals(other: EmailAddress): boolean {
    return this.value === other.value;
  }

  private static isValid(email: string): boolean {
    // Simple regex for demonstration; use a better one in production
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}
