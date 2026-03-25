import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductOrmEntity } from './infrastructure/persistence/typeorm/entities/product-orm.entity';
import { ProductsController } from './interfaces/http/controllers/products.controller';
import { PRODUCT_REPOSITORY } from './domain/repositories/product.repository';
import { TypeOrmProductRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-product.repository';
import { CreateProductUseCase } from './application/use-cases/create-product.use-case';
import { GetProductByIdUseCase } from './application/use-cases/get-product-by-id.use-case';
import { UpdateProductUseCase } from './application/use-cases/update-product.use-case';
import { DeleteProductUseCase } from './application/use-cases/delete-product.use-case';
import { GetAllProductUseCase } from './application/use-cases/get-all-products-case';
import { ID_GENERATOR } from './domain/services/id-generator.interface';
import { UuidGenerator } from './infrastructure/service/uuid-generator';
import { GetProductsByCategoryUseCase } from './application/use-cases/get-product-by-category-id.use-case';

@Module({
  imports: [TypeOrmModule.forFeature([ProductOrmEntity])],
  controllers: [ProductsController],
  providers: [
    { provide: PRODUCT_REPOSITORY, useClass: TypeOrmProductRepository },
    { provide: ID_GENERATOR, useClass: UuidGenerator },
    CreateProductUseCase,
    GetAllProductUseCase,
    GetProductByIdUseCase,
    UpdateProductUseCase,
    DeleteProductUseCase,
    GetProductsByCategoryUseCase,
  ],
  exports: [PRODUCT_REPOSITORY],
})
export class ProductsModule {}
