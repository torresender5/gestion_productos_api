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
import { SuppliersService } from '@/modules/suppliers/suppliers.service';
import { CreateSupplierDto, UpdateSupplierDto, PaginationQueryDto } from '@/modules/suppliers/dto';
import { SupplierEntity, PaginatedSuppliersEntity } from '@/modules/suppliers/entities';
import { Roles } from '@/common/decorators';

@ApiTags('suppliers')
@ApiBearerAuth('JWT-auth')
@Controller('suppliers')
export class SuppliersController {
  constructor(private readonly suppliersService: SuppliersService) {}

  @Post()
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Crear proveedor', description: 'Crea un nuevo proveedor' })
  @ApiResponse({ status: 201, type: SupplierEntity })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  async create(@Body() createSupplierDto: CreateSupplierDto) {
    return this.suppliersService.create(createSupplierDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar proveedores', description: 'Retorna lista paginada de proveedores' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiResponse({ status: 200, type: PaginatedSuppliersEntity })
  async findAll(@Query() query: PaginationQueryDto) {
    return this.suppliersService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener proveedor', description: 'Retorna un proveedor por ID' })
  @ApiResponse({ status: 200, type: SupplierEntity })
  @ApiResponse({ status: 404, description: 'Proveedor no encontrado' })
  async findOne(@Param('id') id: string) {
    return this.suppliersService.findOne(id);
  }

  @Patch(':id')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Actualizar proveedor', description: 'Actualiza un proveedor existente' })
  @ApiResponse({ status: 200, type: SupplierEntity })
  @ApiResponse({ status: 404, description: 'Proveedor no encontrado' })
  async update(
    @Param('id') id: string,
    @Body() updateSupplierDto: UpdateSupplierDto,
  ) {
    return this.suppliersService.update(id, updateSupplierDto);
  }

  @Delete(':id')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Eliminar proveedor', description: 'Elimina un proveedor' })
  @ApiResponse({ status: 200, description: 'Proveedor eliminado' })
  @ApiResponse({ status: 404, description: 'Proveedor no encontrado' })
  async remove(@Param('id') id: string) {
    await this.suppliersService.remove(id);
    return { message: 'Proveedor eliminado exitosamente' };
  }
}
