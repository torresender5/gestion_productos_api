import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';
import { PaymentStatusEnum } from '../../../common/enums';

export class UpdateInvoiceStatusDto {
  @ApiPropertyOptional({
    description: 'Nuevo estado de pago',
    enum: ['PAID', 'PENDING'],
  })
  @IsOptional()
  @IsEnum(PaymentStatusEnum)
  status?: PaymentStatusEnum;
}
