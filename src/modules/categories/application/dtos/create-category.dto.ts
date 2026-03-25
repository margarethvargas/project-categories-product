import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsPositive, MaxLength } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @ApiProperty()
  name: string;

  @IsPositive()
  @ApiProperty()
  order: number;
}
