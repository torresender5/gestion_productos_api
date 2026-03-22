import { ApiProperty } from '@nestjs/swagger';

export class SupplierEntity {
  @ApiProperty({ example: 'uuid-1234-5678' })
  id: string;

  @ApiProperty({ example: 'Distribuidora ABC' })
  name: string;

  @ApiProperty({ example: '12345678901' })
  document: string;

  @ApiProperty({ example: 'contacto@distribuidora.com' })
  email: string;

  @ApiProperty({ example: '+573001234567' })
  phone: string;

  @ApiProperty({ example: 'Carrera 5 #12-34' })
  address: string;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  updatedAt: Date;
}

export class PaginatedSuppliersEntity {
  @ApiProperty({ type: [SupplierEntity] })
  data: SupplierEntity[];

  @ApiProperty({ example: 30 })
  total: number;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  limit: number;

  @ApiProperty({ example: 3 })
  totalPages: number;
}
