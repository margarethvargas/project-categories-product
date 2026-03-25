import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  PRODUCT_REPOSITORY,
  type ProductsRepository,
} from '../../domain/repositories/product.repository';
import { Product } from '../../domain/entities/product.entity';
import { UpdateProductsDto } from '../dtos/update-product.dto';

@Injectable()
export class UpdateProductUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: ProductsRepository,
  ) {}

  async execute(productId: string, dto: UpdateProductsDto): Promise<Product> {
    const product = await this.productRepository.findById(productId);

    if (!product) throw new NotFoundException('Producto no encontrado');

    product.update(dto);

    await this.productRepository.save(product);

    return product;
  }
}
