import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { SalesService } from '@/modules/sales/sales.service';
import { CreateSaleDto, UpdateSaleDto, PaginationQueryDto } from '@/modules/sales/dto';
import { SaleEntity, PaginatedSalesEntity } from '@/modules/sales/entities';
import { Roles } from '@/common/decorators';

@ApiTags('sales')
@ApiBearerAuth('JWT-auth')
@Controller('sales')
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @Post()
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Crear venta', description: 'Crea una nueva venta con items y actualiza stock' })
  @ApiResponse({ status: 201, type: SaleEntity })
  @ApiResponse({ status: 400, description: 'Stock insuficiente o datos inválidos' })
  @ApiResponse({ status: 404, description: 'Cliente o producto no encontrado' })
  async create(@Body() createSaleDto: CreateSaleDto) {
    return this.salesService.create(createSaleDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar ventas', description: 'Retorna lista paginada de ventas' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'paymentStatus', required: false, enum: ['PAID', 'PENDING'] })
  @ApiResponse({ status: 200, type: PaginatedSalesEntity })
  async findAll(@Query() query: PaginationQueryDto) {
    return this.salesService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener venta', description: 'Retorna una venta por ID' })
  @ApiResponse({ status: 200, type: SaleEntity })
  @ApiResponse({ status: 404, description: 'Venta no encontrada' })
  async findOne(@Param('id') id: string) {
    return this.salesService.findOne(id);
  }

  @Patch(':id')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Actualizar venta', description: 'Actualiza una venta existente' })
  @ApiResponse({ status: 200, type: SaleEntity })
  @ApiResponse({ status: 404, description: 'Venta no encontrada' })
  async update(
    @Param('id') id: string,
    @Body() updateSaleDto: UpdateSaleDto,
  ) {
    return this.salesService.update(id, updateSaleDto);
  }

  @Patch(':id/payment')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Marcar como pagada', description: 'Marca una venta como pagada' })
  @ApiResponse({ status: 200, type: SaleEntity })
  @ApiResponse({ status: 404, description: 'Venta no encontrada' })
  async markAsPaid(@Param('id') id: string) {
    return this.salesService.markAsPaid(id);
  }

  @Delete(':id')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Eliminar venta', description: 'Elimina una venta y restaura stock' })
  @ApiResponse({ status: 200, description: 'Venta eliminada' })
  @ApiResponse({ status: 404, description: 'Venta no encontrada' })
  async remove(@Param('id') id: string) {
    await this.salesService.remove(id);
    return { message: 'Venta eliminada exitosamente' };
  }
}
