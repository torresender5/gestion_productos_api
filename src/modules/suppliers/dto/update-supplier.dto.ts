import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, MinLength, MaxLength } from 'class-validator';

export class UpdateSupplierDto {
  @ApiPropertyOptional({ example: 'Distribuidora ABC', description: 'Nombre del proveedor' })
  @IsString()
  @IsOptional()
  @MinLength(2)
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional({ example: '12345678901', description: 'NIT o documento' })
  @IsString()
  @IsOptional()
  @MinLength(5)
  @MaxLength(20)
  document?: string;

  @ApiPropertyOptional({ example: 'contacto@distribuidora.com', description: 'Correo electrónico' })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiPropertyOptional({ example: '+573001234567', description: 'Teléfono' })
  @IsString()
  @IsOptional()
  @MinLength(7)
  @MaxLength(20)
  phone?: string;

  @ApiPropertyOptional({ example: 'Carrera 5 #12-34', description: 'Dirección' })
  @IsString()
  @IsOptional()
  @MinLength(5)
  @MaxLength(255)
  address?: string;
}
