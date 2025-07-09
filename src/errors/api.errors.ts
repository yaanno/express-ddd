// Base custom error class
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

// Specific error types
export class NotFoundError extends ApiError {
  constructor(message: string = "Resource not found", details?: any) {
    super(message, 404, details);
  }
}

export class BadRequestError extends ApiError {
  constructor(message: string = "Bad request", details?: any) {
    super(message, 400, details);
  }
}

export class ConflictError extends ApiError {
  constructor(message: string = "Conflict", details?: any) {
    super(message, 409, details);
  }
}

// Add other common errors as needed, e.g., UnauthorizedError (401), ForbiddenError (403), InternalServerError (500)
export class InternalServerError extends ApiError {
  constructor(message: string = "Internal server error", details?: any) {
    super(message, 500, details);
  }
}
export class UnauthorizedError extends ApiError {
  constructor(message: string = "Unauthorized", details?: any) {
    super(message, 401, details);
  }
}
export class ForbiddenError extends ApiError {
  constructor(message: string = "Forbidden", details?: any) {
    super(message, 403, details);
  }
}
export class ServiceUnavailableError extends ApiError {
  constructor(message: string = "Service unavailable", details?: any) {
    super(message, 503, details);
  }
}

export class ValidateError extends ApiError {
  constructor(message: string = "Bad request", details?: any) {
    super(message, 400, details);
  }
}

export class ValidationError extends ApiError {
  constructor(message: string = 'Validation Error', public details: any[] = []) {
    super(message, 422, details);
  }
}

export class RepositoryError extends ApiError {
  constructor(message: string = "Repository error", details?: any) {
    super(message, 500, details);
  }
}

export class ServiceError extends ApiError {
  constructor(message: string = "Service error", details?: any) {
    super(message, 500, details);
  }
}