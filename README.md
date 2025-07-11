# Express-DDD Example Project

## Overview

This project is an exercise to implement a clean, modular architecture for a Node.js REST API using **Domain-Driven Design (DDD)** principles, TypeScript, and [tsoa](https://github.com/lukeautry/tsoa) for OpenAPI documentation. The domain modeled here is a simple order management system.

---

## Features

- **Domain-Driven Design:** Clear separation of domain, application, infrastructure, and API layers.
- **TypeScript:** Strong typing and modern language features.
- **Validation:** Input validation using DTOs and value objects.
- **Custom Error Handling:** Consistent error responses with custom error classes.
- **Repository Pattern:** Easily swap data storage implementations.
- **Logging:** Structured logging for debugging and monitoring.
- **OpenAPI Documentation:** Auto-generated API docs via tsoa.

---

## Project Structure

```
src/
  application/         # Application services (use cases)
    order.service.ts
  controllers/         # API controllers (HTTP layer)
    order.controller.ts
  domain/              # Domain layer (entities, repositories, value objects)
    order.entity.ts
    order.repository.ts
    value-objects/
      email-address.vo.ts
  dtos/                # Data Transfer Objects (API boundary)
    create-order.dto.ts
    retrieve-order.dto.ts
  errors/              # Custom error types
    api.errors.ts
  event/               # Domain or integration events
    order.event-handler.ts
  infrastructure/      # Infrastructure implementations (e.g., persistence)
    in-memory-order.repository.ts
  shared/              # Shared utilities
    validate.ts
  app.ts               # Express app setup
  routes.ts            # API route definitions
  server.ts            # Server entry point
  swagger.json         # OpenAPI spec (generated)
```

---

## Domain Model

- **Order Entity:** Represents an order with properties like `id`, `userId`, `productIds`, and `createdAt`.
- **Value Objects:** Encapsulate domain rules (e.g., `EmailAddress` for email validation).
- **Repository Interface:** Abstracts data access for orders.

---

## API Endpoints

### Create Order

- **POST** `/orders`
- **Request Body:**
  ```json
  {
    "userId": "string",
    "productIds": ["string", ...]
  }
  ```
- **Responses:**
  - `201 Created`: Order created successfully.
  - `400 Bad Request`: Invalid input data.
  - `409 Conflict`: Resource already exists.
  - `500 Internal Server Error`: Unexpected error.

### Get Orders

- **GET** `/orders`
- **Responses:**
  - `200 Success`: Returns a list of orders.
  - `500 Internal Server Error`: Unexpected error.

---

## Error Handling

Custom error classes provide consistent error responses:

- `BadRequestError`
- `ConflictError`
- `InternalServerError`
- Others as needed

Controllers catch and map errors to appropriate HTTP status codes.

---

## Validation

- **DTOs:** Use `class-validator` decorators for input validation.
- **Value Objects:** Enforce domain invariants (e.g., valid email format).

---

## Running the Project

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Build the project:**

   ```bash
   npm run build
   ```

3. **Start the server:**

   ```bash
   npm start
   ```

4. **API Documentation:**  
   Visit `/docs` (or `/swagger`) for interactive OpenAPI docs.

---

## Testing

- Unit tests can be added for services, domain entities, and controllers.
- Use your preferred test runner (e.g., Jest, Mocha).

---

## Extending the Project

- Add new domain entities, value objects, or aggregates as needed.
- Implement additional repository types (e.g., database, external API).
- Add domain events for side effects (e.g., notifications).

---

## License

MIT

---
