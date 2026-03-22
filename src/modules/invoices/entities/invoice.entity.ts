import { ApiProperty } from '@nestjs/swagger';

export class InvoiceEntity {
  @ApiProperty({ example: 'uuid-1234-5678' })
  id: string;

  @ApiProperty({ example: 'INV-2024-0001' })
  invoiceNumber: string;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  date: Date;

  @ApiProperty({ example: 4200000 })
  subtotal: number;

  @ApiProperty({ example: 336000 })
  tax: number;

  @ApiProperty({ example: 4536000 })
  total: number;

  @ApiProperty({ example: 'PENDING', enum: ['PAID', 'PENDING'] })
  status: string;

  @ApiProperty({ example: '123456789' })
  clientDocument: string;

  @ApiProperty({ example: 'Calle 123 #45-67' })
  clientAddress: string;

  @ApiProperty({ example: 'uuid-sale' })
  saleId: string;

  @ApiProperty({ example: 'uuid-client' })
  clientId: string;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  updatedAt: Date;
}

export class PaginatedInvoicesEntity {
  @ApiProperty({ type: [InvoiceEntity] })
  data: InvoiceEntity[];

  @ApiProperty({ example: 50 })
  total: number;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  limit: number;

  @ApiProperty({ example: 5 })
  totalPages: number;
}
