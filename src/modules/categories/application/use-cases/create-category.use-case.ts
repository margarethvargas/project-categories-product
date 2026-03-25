import { Injectable, Inject } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import {
  CATEGORY_REPOSITORY,
  type CategoryRepository,
} from '../../domain/repositories/category.repository';
import { CreateCategoryDto } from '../dtos/create-category.dto';
import { Category } from '../../domain/entities/category.entity';

@Injectable()
export class CreateCategoryUserCase {
  constructor(
    @Inject(CATEGORY_REPOSITORY)
    private readonly categoryRepository: CategoryRepository,
  ) {}

  async execute(dto: CreateCategoryDto): Promise<Category> {
    const category = new Category(uuidv4(), dto.name, dto.order, new Date());
    await this.categoryRepository.create(category);
    return category;
  }
}
