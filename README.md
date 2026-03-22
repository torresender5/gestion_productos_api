<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">
  API REST para gestión de productos, ventas y facturación
</p>

## Descripción

API REST completa para la gestión de un sistema de ventas e inventario. Permite administrar productos, clientes, proveedores, compras, ventas y generación de facturas.

## Módulos

- **Auth** - Autenticación JWT con registro, login y refresh tokens
- **Products** - Gestión de productos con SKU único, categorías, precios y control de stock
- **Clients** - Gestión de clientes
- **Suppliers** - Gestión de proveedores
- **Purchases** - Registro de compras a proveedores
- **Sales** - Ventas con cálculo automático de impuestos (8%) y control de stock
- **Invoices** - Generación de facturas asociadas a ventas

## Stack Tecnológico

- **Framework**: NestJS con TypeScript
- **Base de datos**: PostgreSQL con Prisma ORM
- **Autenticación**: JWT con Passport.js
- **Documentación**: Swagger/OpenAPI
- **Validación**: class-validator y class-transformer

## Requisitos

- Node.js 18+
- PostgreSQL 14+
- npm o yarn

## Configuración

1. Clonar el repositorio
2. Instalar dependencias:

   ```bash
   npm install
   ```

3. Configurar variables de entorno en `.env`:

   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/db_name"
   JWT_SECRET="your-secret-key"
   JWT_REFRESH_SECRET="your-refresh-secret"
   PORT=3000
   ```

4. Generar el cliente Prisma y ejecutar migraciones:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate:dev
   ```

## Scripts Disponibles

```bash
# Desarrollo
npm run start:dev      # Iniciar con hot reload
npm run start:debug    # Iniciar en modo debug

# Producción
npm run build           # Compilar TypeScript
npm run start:prod      # Ejecutar build de producción

# Linting y formato
npm run lint            # ESLint con auto-fix
npm run format          # Prettier

# Testing
npm run test            # Tests unitarios
npm run test:watch      # Tests en modo watch
npm run test:cov        # Coverage report
npm run test:e2e        # Tests end-to-end

# Prisma
npm run prisma:generate # Generar cliente Prisma
npm run prisma:migrate:dev  # Migraciones en desarrollo
```

## Documentación API

Una vez iniciada la aplicación, accede a Swagger UI:

```
http://localhost:3000/api/docs
```

## Estructura del Proyecto

```
src/
├── common/           # Decoradores, guards, filtros, interceptores
├── modules/         # Módulos de la aplicación
│   ├── auth/        # Autenticación
│   ├── products/    # Gestión de productos
│   ├── clients/     # Gestión de clientes
│   ├── suppliers/   # Gestión de proveedores
│   ├── purchases/   # Gestión de compras
│   ├── sales/       # Gestión de ventas
│   └── invoices/    # Gestión de facturas
└── prisma/          # Servicio de Prisma
prisma/
└── schema.prisma    # Esquema de la base de datos
```

## Modelo de Datos

- **User**: Usuarios del sistema (ADMIN, USER)
- **Product**: Productos con SKU único, precios y stock
- **Client**: Clientes con información de contacto
- **Supplier**: Proveedores
- **Purchase/PurchaseItem**: Compras a proveedores
- **Sale/SaleItem**: Ventas con detalle de items
- **Invoice**: Facturas asociadas a ventas

## Autenticación

La API usa JWT Bearer token. Para acceder a endpoints protegidos:

1. Registrarse o iniciar sesión en `/auth/register` o `/auth/login`
2. Usar el `accessToken` recibido en el header:
   ```
   Authorization: Bearer <access_token>
   ```

## Roles

- **ADMIN**: Acceso completo a todos los endpoints
- **USER**: Acceso de solo lectura (según configuración)

## Licencia

MIT
