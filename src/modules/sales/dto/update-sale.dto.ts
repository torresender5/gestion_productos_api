import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsEnum, IsUUID } from 'class-validator';
import { PaymentStatusEnum } from '../../../common/enums';

export class UpdateSaleDto {
  @ApiPropertyOptional({ example: 'uuid-client-123', description: 'ID del cliente' })
  @IsOptional()
  @IsUUID()
  clientId?: string;

  @ApiPropertyOptional({
    description: 'Estado de pago',
    enum: ['PAID', 'PENDING'],
  })
  @IsOptional()
  @IsEnum(PaymentStatusEnum)
  paymentStatus?: PaymentStatusEnum;
}
