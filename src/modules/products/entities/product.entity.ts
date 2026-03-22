import { ApiProperty } from '@nestjs/swagger';

export class ProductEntity {
  @ApiProperty({ example: 'uuid-1234-5678' })
  id: string;

  @ApiProperty({ example: 'Laptop HP 15"' })
  name: string;

  @ApiProperty({ example: 'Laptop HP con procesador Intel i5' })
  description: string;

  @ApiProperty({ example: 'LAP-HP-001' })
  sku: string;

  @ApiProperty({ example: 'Electrónicos' })
  category: string;

  @ApiProperty({ example: 1500000 })
  purchasePrice: number;

  @ApiProperty({ example: 1850000 })
  salePrice: number;

  @ApiProperty({ example: 10 })
  stock: number;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  updatedAt: Date;
}

export class PaginatedProductsEntity {
  @ApiProperty({ type: [ProductEntity] })
  data: ProductEntity[];

  @ApiProperty({ example: 100 })
  total: number;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  limit: number;

  @ApiProperty({ example: 10 })
  totalPages: number;
}
