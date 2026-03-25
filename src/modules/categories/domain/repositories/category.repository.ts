import { Category } from '../entities/category.entity';

export interface CategoryRepository {
  create(category: Category): Promise<void>;
  findById(categoryId: string): Promise<Category | null>;
  findAll(): Promise<Category[]>;
  update(category: Category): Promise<void>;
  delete(categoryId: string): Promise<void>;
}

export const CATEGORY_REPOSITORY = Symbol('CATEGORY_REPOSITORY');
