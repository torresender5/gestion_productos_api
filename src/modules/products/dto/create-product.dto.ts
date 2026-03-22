import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, MinLength, MaxLength, Min } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Laptop HP 15"', description: 'Nombre del producto' })
  @IsString()
  @MinLength(3)
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional({ example: 'Laptop HP con procesador Intel i5', description: 'Descripción del producto' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 'LAP-HP-001', description: 'Código SKU único' })
  @IsString()
  @MinLength(3)
  @MaxLength(50)
  sku: string;

  @ApiProperty({ example: 'Electrónicos', description: 'Categoría del producto' })
  @IsString()
  category: string;

  @ApiProperty({ example: 1500000, description: 'Precio de compra' })
  @IsNumber()
  @Min(0)
  purchasePrice: number;

  @ApiProperty({ example: 1850000, description: 'Precio de venta' })
  @IsNumber()
  @Min(0)
  salePrice: number;

  @ApiPropertyOptional({ example: 10, description: 'Stock inicial', default: 0 })
  @IsNumber()
  @IsOptional()
  @Min(0)
  stock?: number;
}
