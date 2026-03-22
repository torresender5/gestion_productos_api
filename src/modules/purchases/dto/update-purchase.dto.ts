import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsEnum, IsUUID } from 'class-validator';
import { PaymentStatusEnum } from '../../../common/enums';

export class UpdatePurchaseDto {
  @ApiPropertyOptional({ example: 'uuid-supplier-123', description: 'ID del proveedor' })
  @IsOptional()
  @IsUUID()
  supplierId?: string;

  @ApiPropertyOptional({
    description: 'Estado de pago',
    enum: ['PAID', 'PENDING'],
  })
  @IsOptional()
  @IsEnum(PaymentStatusEnum)
  paymentStatus?: PaymentStatusEnum;
}
