import { ApiProperty } from '@nestjs/swagger';

export class PurchaseItemEntity {
  @ApiProperty({ example: 'uuid-1234' })
  id: string;

  @ApiProperty({ example: 5 })
  quantity: number;

  @ApiProperty({ example: 150000 })
  unitPrice: number;

  @ApiProperty({ example: 750000 })
  subtotal: number;

  @ApiProperty({ example: 'uuid-product' })
  productId: string;
}

export class PurchaseEntity {
  @ApiProperty({ example: 'uuid-1234-5678' })
  id: string;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  date: Date;

  @ApiProperty({ example: 1250000 })
  total: number;

  @ApiProperty({ example: 'PENDING', enum: ['PAID', 'PENDING'] })
  paymentStatus: string;

  @ApiProperty({ example: 'uuid-supplier' })
  supplierId: string;

  @ApiProperty({ type: [PurchaseItemEntity] })
  items: PurchaseItemEntity[];

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  updatedAt: Date;
}

export class PaginatedPurchasesEntity {
  @ApiProperty({ type: [PurchaseEntity] })
  data: PurchaseEntity[];

  @ApiProperty({ example: 50 })
  total: number;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  limit: number;

  @ApiProperty({ example: 5 })
  totalPages: number;
}
