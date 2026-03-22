import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, Min } from 'class-validator';

export class UpdateProductDto {
  @ApiPropertyOptional({ example: 'Laptop HP 15"', description: 'Nombre del producto' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ example: 'Laptop HP con procesador Intel i5', description: 'Descripción del producto' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ example: 'LAP-HP-002', description: 'Código SKU único' })
  @IsString()
  @IsOptional()
  sku?: string;

  @ApiPropertyOptional({ example: 'Electrónicos', description: 'Categoría del producto' })
  @IsString()
  @IsOptional()
  category?: string;

  @ApiPropertyOptional({ example: 1500000, description: 'Precio de compra' })
  @IsNumber()
  @IsOptional()
  @Min(0)
  purchasePrice?: number;

  @ApiPropertyOptional({ example: 1850000, description: 'Precio de venta' })
  @IsNumber()
  @IsOptional()
  @Min(0)
  salePrice?: number;

  @ApiPropertyOptional({ example: 15, description: 'Stock' })
  @IsNumber()
  @IsOptional()
  @Min(0)
  stock?: number;
}
