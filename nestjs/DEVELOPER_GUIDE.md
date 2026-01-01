# Developer Guide

Welcome to the developer guide for the NestJS Clean Architecture Boilerplate. This document explains the project's structure, core concepts, and how to extend it with new features.

## 1. Project Architecture

The project is structured to enforce a separation of concerns, making the codebase modular, scalable, and easy to maintain.

```
src/
├── common/
│   ├── base/
│   │   ├── base.entity.ts      # Abstract entity with common columns (id, createdAt, etc.)
│   │   └── base.service.ts     # Generic service with reusable CRUD logic
│   ├── database/
│   │   └── database.module.ts  # TypeORM database connection setup
│   ├── interceptors/
│   │   └── sentry.interceptor.ts # Interceptor to capture exceptions with Sentry
│   └── redis/
│       └── redis.module.ts     # Redis cache connection setup
│
├── modules/
│   └── users/
│       ├── dto/
│       │   ├── create-user.dto.ts
│       │   └── update-user.dto.ts
│       ├── entities/
│       │   └── user.entity.ts
│       ├── users.controller.ts
│       ├── users.module.ts
│       └── users.service.ts
│
├── app.module.ts               # Root module, ties everything together
└── main.ts                     # Application entry point
```

-   **`common/`**: Contains shared modules, classes, and utilities that can be used across the entire application.
    -   **`base/`**: Holds the generic building blocks. The `BaseService` is the cornerstone of our reusable CRUD pattern.
    -   **`database/` & `redis/`**: Encapsulate the configuration and connection logic for external services.
    -   **`interceptors/`**: For global interceptors like the one for Sentry.
-   **`modules/`**: This directory contains the feature-specific modules (e.g., `users`, `products`, `orders`). Each module is self-contained and follows a standard structure.

## 2. Core Concept: Generic `BaseService`

To reduce boilerplate code, we use a generic `BaseService<T>`. This abstract class provides standard CRUD (Create, Read, Update, Delete) methods.

**`common/base/base.service.ts`:**
```typescript
export abstract class BaseService<T extends BaseEntity> {
  constructor(private readonly repository: Repository<T>) {}

  async findAll(): Promise<T[]> { /* ... */ }
  async findOne(id: string): Promise<T> { /* ... */ }
  async create(data: DeepPartial<T>): Promise<T> { /* ... */ }
  async update(id: string, data: DeepPartial<T>): Promise<T> { /* ... */ }
  async remove(id: string): Promise<void> { /* ... */ }
}
```

When you create a new service for an entity, you simply extend this `BaseService`.

**Example: `users.service.ts`**
```typescript
@Injectable()
export class UsersService extends BaseService<User> {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {
    super(usersRepository);
  }
  // Custom methods for the User service can be added here.
  // e.g., findByEmail(email: string) { ... }
}
```
As you can see, the `UsersService` gets all CRUD functionality for free and remains clean and empty, ready for more specific business logic.

## 3. How to Create a New Module

Here’s a step-by-step guide to creating a new `Product` module.

### Step 1: Create the Entity

Create the entity file in `src/modules/products/entities/product.entity.ts`. Make sure it extends `BaseEntity`.

```typescript
// src/modules/products/entities/product.entity.ts
import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../common/base/base.entity';

@Entity()
export class Product extends BaseEntity {
  @Column()
  name: string;

  @Column('decimal')
  price: number;
}
```

### Step 2: Create DTOs

Create DTOs for creating and updating the product in `src/modules/products/dto/`.

```typescript
// src/modules/products/dto/create-product.dto.ts
import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  price: number;
}

// src/modules/products/dto/update-product.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) {}
```

### Step 3: Create the Service

Create the service file, extending `BaseService<Product>`.

```typescript
// src/modules/products/products.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../common/base/base.service';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService extends BaseService<Product> {
  constructor(
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
  ) {
    super(productsRepository);
  }
}
```

### Step 4: Create the Controller

Create the controller to handle HTTP requests.

```typescript
// src/modules/products/products.controller.ts
import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  create(@Body() createProductDto: CreateProductDto) { /* ... */ }

  @Get()
  findAll() { /* ... */ }

  // ... other endpoints
}
```

### Step 5: Create the Module

Create the module file to tie everything together.

```typescript
// src/modules/products/products.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { Product } from './entities/product.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Product])],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
```

### Step 6: Import into AppModule

Finally, import your new `ProductsModule` into the root `AppModule`.

```typescript
// src/app.module.ts
// ... other imports
import { ProductsModule } from './modules/products/products.module';

@Module({
  imports: [
    // ... other modules
    UsersModule,
    ProductsModule, // <-- Add your new module here
  ],
  // ...
})
export class AppModule {}
```

That's it! You have successfully added a new, fully functional CRUD module that leverages the clean architecture and reusable components of this boilerplate.
