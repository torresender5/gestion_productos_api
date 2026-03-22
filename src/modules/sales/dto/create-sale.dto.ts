import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsString, IsNumber, IsUUID, IsOptional, IsEnum, IsArray, ValidateNested, IsInt, Min } from 'class-validator';
import { PaymentStatusEnum } from '../../../common/enums';

export class SaleItemDto {
  @ApiProperty({ example: 'uuid-1234', description: 'ID del producto' })
  @IsUUID()
  productId: string;

  @ApiProperty({ example: 2, description: 'Cantidad' })
  @IsInt()
  @Min(1)
  quantity: number;

  @ApiProperty({ example: 1850000, description: 'Precio unitario' })
  @IsNumber()
  @Min(0)
  unitPrice: number;
}

export class CreateSaleDto {
  @ApiProperty({ example: 'uuid-client-123', description: 'ID del cliente' })
  @IsUUID()
  clientId: string;

  @ApiProperty({
    description: 'Items de la venta',
    type: [SaleItemDto],
    example: [
      { productId: 'uuid-1234', quantity: 2, unitPrice: 1850000 },
      { productId: 'uuid-5678', quantity: 1, unitPrice: 500000 },
    ],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SaleItemDto)
  items: SaleItemDto[];

  @ApiPropertyOptional({
    description: 'Estado de pago',
    enum: ['PAID', 'PENDING'],
    default: 'PENDING',
  })
  @IsOptional()
  @IsEnum(PaymentStatusEnum)
  paymentStatus?: PaymentStatusEnum;
}
