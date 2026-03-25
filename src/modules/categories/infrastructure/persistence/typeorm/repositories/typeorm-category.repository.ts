import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CategoryOrmEntity } from '../entities/category.orm-entity';
import { Repository } from 'typeorm';
import { CategoryRepository } from '../../../../domain/repositories/category.repository';
import { Category } from '../../../../domain/entities/category.entity';

@Injectable()
export class TypeOrmCategoryRepository implements CategoryRepository {
  constructor(
    @InjectRepository(CategoryOrmEntity)
    private readonly repo: Repository<CategoryOrmEntity>,
  ) {}

  async findAll(): Promise<Category[]> {
    const orms = await this.repo.find();
    return orms.map(
      (orm) => new Category(orm.categoryId, orm.name, orm.order, orm.createdAt),
    );
  }

  async findById(categoryId: string): Promise<Category | null> {
    const orm = await this.repo.findOne({ where: { categoryId } });
    if (!orm) return null;
    return new Category(orm.categoryId, orm.name, orm.order, orm.createdAt);
  }

  async create(category: Category): Promise<void> {
    const orm = new CategoryOrmEntity();
    orm.categoryId = category.categoryId;
    orm.name = category.name;
    orm.order = category.order;
    orm.createdAt = category.createdAt;
    await this.repo.save(orm);
  }

  async update(category: Category): Promise<void> {
    await this.repo.save({
      categoryId: category.categoryId,
      name: category.name,
      order: category.order,
      createdAt: category.createdAt,
    });
  }

  async delete(categoryId: string): Promise<void> {
    await this.repo.delete({ categoryId });
  }
}
