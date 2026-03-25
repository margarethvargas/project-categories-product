import { Product } from '../entities/product.entity';

export const PRODUCT_REPOSITORY = Symbol('PRODUCT_REPOSITORY');

export interface ProductsRepository {
  findById(productId: string): Promise<Product | null>;
  findAll(): Promise<Product[]>;
  delete(productId: string): Promise<void>;
  save(product: Product): Promise<void>;
  findByCategoryId(categoryId: string): Promise<Product[]>;
}
