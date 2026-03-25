import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateCategoryDto } from '../../../application/dtos/create-category.dto';
import { UpdateCategoryDto } from '../../../application/dtos/update-category.dto';
import { CreateCategoryUserCase } from '../../../application/use-cases/create-category.use-case';
import { DeleteCategoryUseCase } from '../../../application/use-cases/delete-category.use-case';
import { GetAllCategoryUseCase } from '../../../application/use-cases/get-all-category.use-case';
import { GetCategoryByIdUseCase } from '../../../application/use-cases/get-category-by-id.use-case';
import { UpdateCategoryUseCase } from '../../../application/use-cases/update-category.use-case';

@Controller('categories')
export class CategoriesController {
  constructor(
    private readonly createCategory: CreateCategoryUserCase,
    private readonly getAllCategory: GetAllCategoryUseCase,
    private readonly getCategoryById: GetCategoryByIdUseCase,
    private readonly updateCategory: UpdateCategoryUseCase,
    private readonly deleteCategory: DeleteCategoryUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  created(@Body() dto: CreateCategoryDto) {
    return this.createCategory.execute(dto);
  }

  @Get()
  findAll() {
    return this.getAllCategory.execute();
  }

  @Get(':categoryId')
  findOne(@Param('categoryId') categoryId: string) {
    return this.getCategoryById.execute(categoryId);
  }

  @Patch(':categoryId')
  update(
    @Param('categoryId') categoryId: string,
    @Body() dto: UpdateCategoryDto,
  ) {
    return this.updateCategory.execute(categoryId, dto);
  }

  @Delete(':categoryId')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('categoryId') categoryId: string) {
    return this.deleteCategory.execute(categoryId);
  }
}
