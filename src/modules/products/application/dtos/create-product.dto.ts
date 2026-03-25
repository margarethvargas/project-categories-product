import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsUUID,
  IsOptional,
  Min,
  MaxLength,
  IsInt,
} from 'class-validator';

export class CreateProductsDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @ApiProperty()
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  description: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @ApiProperty()
  price: number;

  @IsOptional()
  @IsUUID()
  @ApiProperty()
  categoryId: string | null;

  @IsInt()
  @Min(0)
  @ApiProperty()
  stock: number;
}
