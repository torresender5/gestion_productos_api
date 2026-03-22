import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, MinLength, MaxLength } from 'class-validator';

export class CreateSupplierDto {
  @ApiProperty({ example: 'Distribuidora ABC', description: 'Nombre del proveedor' })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;

  @ApiProperty({ example: '12345678901', description: 'NIT o documento' })
  @IsString()
  @MinLength(5)
  @MaxLength(20)
  document: string;

  @ApiProperty({ example: 'contacto@distribuidora.com', description: 'Correo electrónico' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '+573001234567', description: 'Teléfono' })
  @IsString()
  @MinLength(7)
  @MaxLength(20)
  phone: string;

  @ApiProperty({ example: 'Carrera 5 #12-34', description: 'Dirección' })
  @IsString()
  @MinLength(5)
  @MaxLength(255)
  address: string;
}
