import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { InvoicesService } from '@/modules/invoices/invoices.service';
import { UpdateInvoiceStatusDto, PaginationQueryDto } from '@/modules/invoices/dto';
import { InvoiceEntity, PaginatedInvoicesEntity } from '@/modules/invoices/entities';
import { Roles } from '@/common/decorators';

@ApiTags('invoices')
@ApiBearerAuth('JWT-auth')
@Controller('invoices')
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @Post('from-sale/:saleId')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Generar factura', description: 'Genera una factura a partir de una venta' })
  @ApiResponse({ status: 201, type: InvoiceEntity })
  @ApiResponse({ status: 404, description: 'Venta no encontrada' })
  @ApiResponse({ status: 409, description: 'La venta ya tiene factura' })
  async generateFromSale(@Param('saleId') saleId: string) {
    return this.invoicesService.generateFromSale(saleId);
  }

  @Get()
  @ApiOperation({ summary: 'Listar facturas', description: 'Retorna lista paginada de facturas' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, enum: ['PAID', 'PENDING'] })
  @ApiResponse({ status: 200, type: PaginatedInvoicesEntity })
  async findAll(@Query() query: PaginationQueryDto) {
    return this.invoicesService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener factura', description: 'Retorna una factura por ID' })
  @ApiResponse({ status: 200, type: InvoiceEntity })
  @ApiResponse({ status: 404, description: 'Factura no encontrada' })
  async findOne(@Param('id') id: string) {
    return this.invoicesService.findOne(id);
  }

  @Patch(':id/status')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Cambiar estado', description: 'Actualiza el estado de pago de una factura' })
  @ApiResponse({ status: 200, type: InvoiceEntity })
  @ApiResponse({ status: 404, description: 'Factura no encontrada' })
  async updateStatus(
    @Param('id') id: string,
    @Body() updateDto: UpdateInvoiceStatusDto,
  ) {
    return this.invoicesService.updateStatus(id, updateDto);
  }
}
