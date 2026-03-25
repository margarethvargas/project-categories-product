import { Inject, Injectable } from '@nestjs/common';
import {
  PRODUCT_REPOSITORY,
  type ProductsRepository,
} from '../../domain/repositories/product.repository';
import { Product } from '../../domain/entities/product.entity';

@Injectable()
export class GetProductsByCategoryUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: ProductsRepository,
  ) {}

  async execute(categoryId: string): Promise<Product[]> {
    return this.productRepository.findByCategoryId(categoryId);
  }
}
