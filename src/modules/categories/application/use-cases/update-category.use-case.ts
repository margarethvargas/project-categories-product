import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Category } from '../../domain/entities/category.entity';
import {
  CATEGORY_REPOSITORY,
  type CategoryRepository,
} from '../../domain/repositories/category.repository';
import { UpdateCategoryDto } from '../dtos/update-category.dto';

@Injectable()
export class UpdateCategoryUseCase {
  constructor(
    @Inject(CATEGORY_REPOSITORY)
    private readonly categoryRepository: CategoryRepository,
  ) {}

  async execute(categoryId: string, dto: UpdateCategoryDto): Promise<Category> {
    const category = await this.categoryRepository.findById(categoryId);
    if (!category) throw new NotFoundException('Categoria no encontrada');

    if (dto.name) category.updateName(dto.name);
    if (dto.order) category.order = dto.order;

    await this.categoryRepository.update(category);
    return category;
  }
}
