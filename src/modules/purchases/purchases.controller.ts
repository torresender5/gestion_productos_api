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
import { PurchasesService } from '@/modules/purchases/purchases.service';
import { CreatePurchaseDto, UpdatePurchaseDto, PaginationQueryDto } from '@/modules/purchases/dto';
import { PurchaseEntity, PaginatedPurchasesEntity } from '@/modules/purchases/entities';
import { Roles } from '@/common/decorators';

@ApiTags('purchases')
@ApiBearerAuth('JWT-auth')
@Controller('purchases')
export class PurchasesController {
  constructor(private readonly purchasesService: PurchasesService) {}

  @Post()
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Crear compra', description: 'Crea una nueva compra con items' })
  @ApiResponse({ status: 201, type: PurchaseEntity })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 404, description: 'Proveedor o producto no encontrado' })
  async create(@Body() createPurchaseDto: CreatePurchaseDto) {
    return this.purchasesService.create(createPurchaseDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar compras', description: 'Retorna lista paginada de compras' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'paymentStatus', required: false, enum: ['PAID', 'PENDING'] })
  @ApiResponse({ status: 200, type: PaginatedPurchasesEntity })
  async findAll(@Query() query: PaginationQueryDto) {
    return this.purchasesService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener compra', description: 'Retorna una compra por ID' })
  @ApiResponse({ status: 200, type: PurchaseEntity })
  @ApiResponse({ status: 404, description: 'Compra no encontrada' })
  async findOne(@Param('id') id: string) {
    return this.purchasesService.findOne(id);
  }

  @Patch(':id')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Actualizar compra', description: 'Actualiza una compra existente' })
  @ApiResponse({ status: 200, type: PurchaseEntity })
  @ApiResponse({ status: 404, description: 'Compra no encontrada' })
  async update(
    @Param('id') id: string,
    @Body() updatePurchaseDto: UpdatePurchaseDto,
  ) {
    return this.purchasesService.update(id, updatePurchaseDto);
  }

  @Patch(':id/payment')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Marcar como pagada', description: 'Marca una compra como pagada' })
  @ApiResponse({ status: 200, type: PurchaseEntity })
  @ApiResponse({ status: 404, description: 'Compra no encontrada' })
  async markAsPaid(@Param('id') id: string) {
    return this.purchasesService.markAsPaid(id);
  }

  @Delete(':id')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Eliminar compra', description: 'Elimina una compra' })
  @ApiResponse({ status: 200, description: 'Compra eliminada' })
  @ApiResponse({ status: 404, description: 'Compra no encontrada' })
  async remove(@Param('id') id: string) {
    await this.purchasesService.remove(id);
    return { message: 'Compra eliminada exitosamente' };
  }
}
