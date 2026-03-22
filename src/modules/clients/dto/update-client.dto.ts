import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional, MinLength, MaxLength } from 'class-validator';

export class UpdateClientDto {
  @ApiPropertyOptional({ example: 'Juan Pérez', description: 'Nombre del cliente' })
  @IsString()
  @IsOptional()
  @MinLength(2)
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional({ example: 'juan@example.com', description: 'Correo electrónico' })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiPropertyOptional({ example: '+573001234567', description: 'Teléfono' })
  @IsString()
  @IsOptional()
  @MinLength(7)
  @MaxLength(20)
  phone?: string;

  @ApiPropertyOptional({ example: 'Calle 123 #45-67', description: 'Dirección' })
  @IsString()
  @IsOptional()
  @MinLength(5)
  @MaxLength(255)
  address?: string;

  @ApiPropertyOptional({ example: '1234567890', description: 'Documento (NIT o cédula)' })
  @IsString()
  @IsOptional()
  @MinLength(5)
  @MaxLength(20)
  document?: string;
}
