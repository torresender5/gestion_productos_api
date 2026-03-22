import { ApiProperty } from '@nestjs/swagger';

export class SaleItemEntity {
  @ApiProperty({ example: 'uuid-1234' })
  id: string;

  @ApiProperty({ example: 2 })
  quantity: number;

  @ApiProperty({ example: 1850000 })
  unitPrice: number;

  @ApiProperty({ example: 3700000 })
  subtotal: number;

  @ApiProperty({ example: 'uuid-product' })
  productId: string;
}

export class SaleEntity {
  @ApiProperty({ example: 'uuid-1234-5678' })
  id: string;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  date: Date;

  @ApiProperty({ example: 4200000 })
  subtotal: number;

  @ApiProperty({ example: 336000 })
  tax: number;

  @ApiProperty({ example: 4536000 })
  total: number;

  @ApiProperty({ example: 'PENDING', enum: ['PAID', 'PENDING'] })
  paymentStatus: string;

  @ApiProperty({ example: 'uuid-client' })
  clientId: string;

  @ApiProperty({ type: [SaleItemEntity] })
  items: SaleItemEntity[];

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  updatedAt: Date;
}

export class PaginatedSalesEntity {
  @ApiProperty({ type: [SaleEntity] })
  data: SaleEntity[];

  @ApiProperty({ example: 100 })
  total: number;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  limit: number;

  @ApiProperty({ example: 10 })
  totalPages: number;
}
