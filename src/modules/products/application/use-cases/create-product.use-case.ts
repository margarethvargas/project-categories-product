import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import {
  PRODUCT_REPOSITORY,
  type ProductsRepository,
} from '../../domain/repositories/product.repository';
import { CreateProductsDto } from '../dtos/create-product.dto';
import { Product } from '../../domain/entities/product.entity';
import {
  ID_GENERATOR,
  type IdGenerator,
} from '../../domain/services/id-generator.interface';

@Injectable()
export class CreateProductUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: ProductsRepository,
    @Inject(ID_GENERATOR)
    private readonly idGenerator: IdGenerator,
  ) {}

  async execute(dto: CreateProductsDto): Promise<Product> {
    try {
      const product = Product.create(
        this.idGenerator.generate(),
        dto.name,
        dto.description,
        dto.price,
        dto.categoryId,
        true,
        dto.stock,
      );

      await this.productRepository.save(product);
      return product;
    } catch (error: any) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      throw new BadRequestException(error.message);
    }
  }
}
