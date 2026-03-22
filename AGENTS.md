# AGENTS.md

This document provides guidelines for agentic coding assistants working in this repository.

## Project Overview

This is a NestJS-based REST API for a product/sales/invoice management system. It uses PostgreSQL with Prisma ORM, JWT authentication, and Swagger documentation.

## Build/Lint/Test Commands

### Build

```bash
npm run build        # Compile TypeScript to dist/
```

### Development

```bash
npm run start         # Start application
npm run start:dev     # Start with watch mode (hot reload)
npm run start:debug   # Start with debug mode
npm run start:prod    # Run compiled production build
```

### Linting & Formatting

```bash
npm run lint          # Run ESLint with auto-fix
npm run format       # Format with Prettier
```

### Testing

```bash
npm run test                    # Run all unit tests
npm run test:watch              # Run tests in watch mode
npm run test:cov                # Run tests with coverage report
npm run test:e2e                # Run end-to-end tests
npm run test -- --testNamePattern="pattern"  # Run specific test by name
npm run test -- path/to/file.spec.ts         # Run single test file
```

### Prisma Commands

```bash
npm run prisma:generate         # Generate Prisma client
npm run prisma:migrate:dev      # Run migrations in dev mode
```

## Code Style Guidelines

### General Conventions

- **Language**: TypeScript (strict mode disabled - `noImplicitAny: false`, `strictNullChecks: false`)
- **Module Resolution**: Node.js style with path aliases (`@/` maps to `src/`)
- **Formatting**: Prettier with single quotes and trailing commas

### Import Conventions

1. **External packages first**, then internal modules
2. **Blank line between external and internal imports**
3. **Use path aliases (`@/`) for internal imports**

```typescript
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreateProductDto, UpdateProductDto } from '@/modules/products/dto';
import { Product } from '@prisma/client';
```

### Naming Conventions

| Type                | Convention             | Example                                        |
| ------------------- | ---------------------- | ---------------------------------------------- |
| Classes             | PascalCase             | `ProductsService`, `ProductEntity`             |
| Interfaces          | PascalCase             | `JwtPayload`                                   |
| DTOs                | PascalCase with suffix | `CreateProductDto`, `UpdateProductDto`         |
| Entities            | PascalCase with suffix | `ProductEntity`, `PaginatedProductsEntity`     |
| Enums               | PascalCase             | `PaymentStatusEnum`, `RoleEnum`                |
| Enum values         | UPPER_SNAKE_CASE       | `PAID`, `PENDING`, `ADMIN`                     |
| Variables/functions | camelCase              | `findOne`, `createProductDto`                  |
| Files               | kebab-case             | `products.service.ts`, `create-product.dto.ts` |
| Database models     | PascalCase             | `Product`, `Sale`, `Invoice`                   |

### Service Pattern

Every service should:

1. Inject `PrismaService` via constructor
2. Throw appropriate NestJS exceptions (`NotFoundException`, `ConflictException`, `BadRequestException`)
3. Use Spanish error messages (e.g., `'Producto con ID ${id} no encontrado'`)
4. Use Prisma include for related data when needed

```typescript
@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findOne(id: string): Promise<Product> {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }

    return product;
  }
}
```

### Controller Pattern

1. Use `@ApiTags`, `@ApiBearerAuth`, `@Controller` decorators
2. Add Swagger decorators (`@ApiOperation`, `@ApiResponse`, `@ApiQuery`)
3. Use `@Roles('ADMIN')` decorator for protected routes
4. Return plain objects for delete operations: `{ message: '...' }`

```typescript
@ApiTags('products')
@ApiBearerAuth('JWT-auth')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Obtener producto' })
  @ApiResponse({ status: 200, type: ProductEntity })
  async findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }
}
```

### DTO Pattern

1. Use class-validator decorators for validation
2. Use `@nestjs/swagger` decorators for API documentation
3. Make optional fields explicit with `@IsOptional()`
4. Include examples in `@ApiProperty`

```typescript
export class CreateProductDto {
  @ApiProperty({ example: 'Laptop HP 15"' })
  @IsString()
  @MinLength(3)
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional({ example: 10, default: 0 })
  @IsNumber()
  @IsOptional()
  @Min(0)
  stock?: number;
}
```

### Entity Pattern (Swagger Serialization)

Create entity classes with `@ApiProperty` and example values for OpenAPI docs:

```typescript
export class ProductEntity {
  @ApiProperty({ example: 'uuid-1234-5678' })
  id: string;

  @ApiProperty({ example: 'Laptop HP 15"' })
  name: string;
}
```

### Pagination Response Pattern

Return paginated results with this structure:

```typescript
return {
  data,
  total,
  page,
  limit,
  totalPages: Math.ceil(total / limit),
};
```

### Module Structure

Each module follows this pattern:

```
modules/{name}/
├── {name}.module.ts
├── {name}.controller.ts
├── {name}.service.ts
├── dto/
│   ├── index.ts
│   ├── create-{name}.dto.ts
│   ├── update-{name}.dto.ts
│   └── pagination-query.dto.ts
└── entities/
    ├── index.ts
    └── {name}.entity.ts
```

### Error Handling

- Use NestJS built-in exceptions
- Use Spanish error messages
- Handle Prisma not found errors explicitly with `NotFoundException`
- Validate business logic (e.g., stock availability, unique constraints)

### Guards & Decorators

- `@Public()` - Marks a route as public (bypasses JWT auth)
- `@Roles('ADMIN' | 'USER')` - Role-based access control
- JWT auth is applied globally via `APP_GUARD`

### Prisma Usage

- Use Prisma adapter with PostgreSQL (`@prisma/adapter-pg`)
- Use `Promise.all` for parallel queries where applicable
- Use `where` clause with `OR` for search functionality
- Use `orderBy: { createdAt: 'desc' }` for default sorting

## API Documentation

- Swagger UI available at: `http://localhost:3000/api/docs`
- Bearer token authentication required for protected endpoints
- CORS enabled for `http://localhost:5173` and `http://localhost:3000`

## Environment Variables

Required in `.env`:

- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - JWT signing secret
- `JWT_REFRESH_SECRET` - Refresh token secret
- `PORT` - Application port (default: 3000)
