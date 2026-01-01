# NestJS Clean Architecture Boilerplate

This is a NestJS boilerplate project designed with clean architecture principles in mind. It comes pre-configured with several essential modules to kickstart your next project, providing a solid foundation for building scalable and maintainable applications.

## Features

-   **Clean Architecture:** Organized structure with a clear separation of concerns.
-   **TypeORM:** Integrated with TypeORM for database interactions (PostgreSQL).
-   **Redis:** Ready-to-use Redis integration for caching via `CacheModule`.
-   **Rate Limiting:** Global request throttling using `@nestjs/throttler`.
-   **Sentry:** Global error monitoring with Sentry integration.
-   **Generic CRUD:** A generic `BaseService` to eliminate boilerplate for simple CRUD operations.
-   **Configuration:** Environment-based configuration using `@nestjs/config`.
-   **Validation:** DTO validation with `class-validator` and `class-transformer`.

## Getting Started

### Prerequisites

-   Node.js (v16 or higher)
-   npm or yarn
-   Docker (for running PostgreSQL and Redis easily)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd nestjs-clean-arch-boilerplate
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Copy the example environment file and update it with your configuration.
    ```bash
    cp .env.example .env
    ```
    You will need to fill in the details for your database, Redis, and Sentry DSN.

### Running the Application

-   **Development Mode:**
    ```bash
    npm run start:dev
    ```
    The application will start with hot-reloading enabled.

-   **Production Mode:**
    ```bash
    npm run build
    npm run start:prod
    ```

## Example API Endpoints

The boilerplate includes a sample `Users` module with the following CRUD endpoints:

| Method | Endpoint      | Description          |
| :----- | :------------ | :------------------- |
| `POST` | `/users`      | Creates a new user.  |
| `GET`    | `/users`      | Retrieves all users. |
| `GET`    | `/users/:id`  | Retrieves a single user by ID. |
| `PATCH`  | `/users/:id`  | Updates a user's details. |
| `DELETE` | `/users/:id`  | Deletes a user.      |

---

For a more detailed explanation of the project structure and how to add new modules, please see the [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md).