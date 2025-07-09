import { BadRequestError } from "../../errors/api.errors";

/**
 * EmailAddress value object
 *
 * @property {string} value - The email address value
 */
export class EmailAddress {
  private readonly value: string;

  constructor(email: string) {
    if (!EmailAddress.isValid(email)) {
      throw new BadRequestError("Invalid email address");
    }
    this.value = email;
  }

  /**
   * Returns the email address value
   *
   * @returns {string} The email address value
   */
  public getValue(): string {
    return this.value;
  }

  /**
   * Compares this email address with another email address
   *
   * @param {EmailAddress} other - The email address to compare with
   * @returns {boolean} True if the email addresses are equal, false otherwise
   */
  public equals(other: EmailAddress): boolean {
    return this.value === other.value;
  }

  /**
   * Validates an email address
   *
   * @param {string} email - The email address to validate
   * @returns {boolean} True if the email address is valid, false otherwise
   */
  private static isValid(email: string): boolean {
    // Simple regex for demonstration; use a better one in production
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}
