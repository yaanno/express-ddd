/**
 * @description: Base custom error class
 * @param {string} message - The error message
 * @param {number} statusCode - The error status code
 * @param {any} details - The error details
 * @returns {ApiError} The api error
 */
export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly details?: any;

  constructor(message: string, statusCode: number, details?: any) {
    super(message);
    this.name = this.constructor.name; // Set the error name to the class name
    this.statusCode = statusCode;
    this.details = details;
    // This line is important for proper stack traces in Node.js
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * @description: Not found error
 * @param {string} message - The error message
 * @param {any} details - The error details
 * @returns {NotFoundError} The not found error
 */
export class NotFoundError extends ApiError {
  constructor(message: string = "Resource not found", details?: any) {
    super(message, 404, details);
  }
}

/**
 * @description: Bad request error
 * @param {string} message - The error message
 * @param {any} details - The error details
 * @returns {BadRequestError} The bad request error
 */
export class BadRequestError extends ApiError {
  constructor(message: string = "Bad request", details?: any) {
    super(message, 400, details);
  }
}

/**
 * @description: Conflict error
 * @param {string} message - The error message
 * @param {any} details - The error details
 * @returns {ConflictError} The conflict error
 */
export class ConflictError extends ApiError {
  constructor(message: string = "Conflict", details?: any) {
    super(message, 409, details);
  }
}

/**
 * @description: Internal server error
 * @param {string} message - The error message
 * @param {any} details - The error details
 * @returns {InternalServerError} The internal server error
 */
export class InternalServerError extends ApiError {
  constructor(message: string = "Internal server error", details?: any) {
    super(message, 500, details);
  }
}

/**
 * @description: Unauthorized error
 * @param {string} message - The error message
 * @param {any} details - The error details
 * @returns {UnauthorizedError} The unauthorized error
 */
export class UnauthorizedError extends ApiError {
  constructor(message: string = "Unauthorized", details?: any) {
    super(message, 401, details);
  }
}

/**
 * @description: Forbidden error
 * @param {string} message - The error message
 * @param {any} details - The error details
 * @returns {ForbiddenError} The forbidden error
 */
export class ForbiddenError extends ApiError {
  constructor(message: string = "Forbidden", details?: any) {
    super(message, 403, details);
  }
}
/**
 * @description: Service unavailable error
 * @param {string} message - The error message
 * @param {any} details - The error details
 * @returns {ServiceUnavailableError} The service unavailable error
 */
export class ServiceUnavailableError extends ApiError {
  constructor(message: string = "Service unavailable", details?: any) {
    super(message, 503, details);
  }
}

/**
 * @description: Validate  error
 * @param {string} message - The error message
 * @param {any} details - The error details
 * @returns {ValidateError} The validate error
 */
export class ValidateError extends ApiError {
  constructor(message: string = "Bad request", details?: any) {
    super(message, 400, details);
  }
}

/**
 * @description: Validation error
 * @param {string} message - The error message
 * @param {any} details - The error details
 * @returns {ValidationError} The validation error
 */
export class ValidationError extends ApiError {
  constructor(message: string = 'Validation Error', public details: any[] = []) {
    super(message, 422, details);
  }
}

/**
 * @description: Repository error
 * @param {string} message - The error message
 * @param {any} details - The error details
 * @returns {RepositoryError} The repository error
 */
export class RepositoryError extends ApiError {
  constructor(message: string = "Repository error", details?: any) {
    super(message, 500, details);
  }
}

/**
 * @description: Service error
 * @param {string} message - The error message
 * @param {any} details - The error details
 * @returns {ServiceError} The service error
 */
export class ServiceError extends ApiError {
  constructor(message: string = "Service error", details?: any) {
    super(message, 500, details);
  }
}