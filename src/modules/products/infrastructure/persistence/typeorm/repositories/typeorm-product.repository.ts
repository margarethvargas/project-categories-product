import { ProductsRepository } from 'src/modules/products/domain/repositories/product.repository';
import { ProductOrmEntity } from '../entities/product-orm.entity';
import { Injectable } from '@nestjs/common';
import { Product } from 'src/modules/products/domain/entities/product.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class TypeOrmProductRepository implements ProductsRepository {
  constructor(
    @InjectRepository(ProductOrmEntity)
    private readonly repo: Repository<ProductOrmEntity>,
  ) {}

  private toORM(product: Product): ProductOrmEntity {
    const orm = new ProductOrmEntity();
    orm.productId = product.productId;
    orm.name = product.name;
    orm.description = product.description;
    orm.price = product.price;
    orm.categoryId = product.categoryId;
    orm.isAvailable = product.isAvailable;
    orm.stock = product.stock;
    return orm;
  }

  async save(product: Product): Promise<void> {
    const entity = this.toORM(product);
    await this.repo.save(entity);
  }

  async findAll(): Promise<Product[]> {
    const orms = await this.repo.find({ relations: ['category'] });
    return orms.map((orm) =>
      Product.fromORM(
        orm.productId,
        orm.name,
        orm.description,
        orm.price,
        orm.categoryId,
        orm.isAvailable,
        orm.stock,
      ),
    );
  }

  async findById(productId: string): Promise<Product | null> {
    const orm = await this.repo.findOne({
      where: { productId },
      relations: ['category'],
    });
    if (!orm) return null;
    return Product.fromORM(
      orm.productId,
      orm.name,
      orm.description,
      orm.price,
      orm.categoryId,
      orm.isAvailable,
      orm.stock,
    );
  }

  async findByCategoryId(categoryId: string): Promise<Product[]> {
    const products: ProductOrmEntity[] = await this.repo.find({
      where: { categoryId },
    });

    return products.map((p) =>
      Product.create(
        p.productId,
        p.name,
        p.description,
        p.price,
        p.categoryId,
        p.isAvailable,
        p.stock,
      ),
    );
  }

  async delete(productId: string): Promise<void> {
    await this.repo.delete({ productId });
  }
}
