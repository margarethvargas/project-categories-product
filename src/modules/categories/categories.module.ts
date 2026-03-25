import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriesController } from './interfaces/http/controllers/categories.controller';
import { CreateCategoryUserCase } from './application/use-cases/create-category.use-case';
import { DeleteCategoryUseCase } from './application/use-cases/delete-category.use-case';
import { UpdateCategoryUseCase } from './application/use-cases/update-category.use-case';
import { GetCategoryByIdUseCase } from './application/use-cases/get-category-by-id.use-case';
import { CategoryOrmEntity } from './infrastructure/persistence/typeorm/entities/category.orm-entity';
import { CATEGORY_REPOSITORY } from './domain/repositories/category.repository';
import { TypeOrmCategoryRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-category.repository';
import { GetAllCategoryUseCase } from './application/use-cases/get-all-category.use-case';
import { ProductsModule } from '../products/products.module';

@Module({
  imports: [ProductsModule, TypeOrmModule.forFeature([CategoryOrmEntity])],
  controllers: [CategoriesController],
  providers: [
    { provide: CATEGORY_REPOSITORY, useClass: TypeOrmCategoryRepository },
    CreateCategoryUserCase,
    DeleteCategoryUseCase,
    GetAllCategoryUseCase,
    GetCategoryByIdUseCase,
    UpdateCategoryUseCase,
  ],
})
export class CategoriesModule {}
