import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsOptional,
  Min,
  MaxLength,
  IsInt,
} from 'class-validator';

export class UpdateProductsDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @ApiProperty()
  name?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  description?: string;

  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @ApiProperty()
  price?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @ApiProperty()
  stock?: number;
}
