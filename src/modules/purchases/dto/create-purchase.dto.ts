import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsString, IsNumber, IsUUID, IsOptional, IsEnum, IsArray, ValidateNested, IsInt, Min } from 'class-validator';
import { PaymentStatusEnum } from '../../../common/enums';

export class PurchaseItemDto {
  @ApiProperty({ example: 'uuid-1234', description: 'ID del producto' })
  @IsUUID()
  productId: string;

  @ApiProperty({ example: 5, description: 'Cantidad' })
  @IsInt()
  @Min(1)
  quantity: number;

  @ApiProperty({ example: 150000, description: 'Precio unitario' })
  @IsNumber()
  @Min(0)
  unitPrice: number;
}

export class CreatePurchaseDto {
  @ApiProperty({ example: 'uuid-supplier-123', description: 'ID del proveedor' })
  @IsUUID()
  supplierId: string;

  @ApiProperty({
    description: 'Items de la compra',
    type: [PurchaseItemDto],
    example: [
      { productId: 'uuid-1234', quantity: 5, unitPrice: 150000 },
      { productId: 'uuid-5678', quantity: 10, unitPrice: 50000 },
    ],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PurchaseItemDto)
  items: PurchaseItemDto[];

  @ApiPropertyOptional({
    description: 'Estado de pago',
    enum: ['PAID', 'PENDING'],
    default: 'PENDING',
  })
  @IsOptional()
  @IsEnum(PaymentStatusEnum)
  paymentStatus?: PaymentStatusEnum;
}
