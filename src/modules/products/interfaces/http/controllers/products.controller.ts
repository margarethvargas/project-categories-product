import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CreateProductsDto } from 'src/modules/products/application/dtos/create-product.dto';
import { UpdateProductsDto } from 'src/modules/products/application/dtos/update-product.dto';
import { CreateProductUseCase } from 'src/modules/products/application/use-cases/create-product.use-case';
import { DeleteProductUseCase } from 'src/modules/products/application/use-cases/delete-product.use-case';
import { GetAllProductUseCase } from 'src/modules/products/application/use-cases/get-all-products-case';
import { GetProductsByCategoryUseCase } from 'src/modules/products/application/use-cases/get-product-by-category-id.use-case';
import { GetProductByIdUseCase } from 'src/modules/products/application/use-cases/get-product-by-id.use-case';
import { UpdateProductUseCase } from 'src/modules/products/application/use-cases/update-product.use-case';

@Controller('products')
export class ProductsController {
  constructor(
    private readonly createProduct: CreateProductUseCase,
    private readonly getAllProducts: GetAllProductUseCase,
    private readonly getProductbyId: GetProductByIdUseCase,
    private readonly updateProduct: UpdateProductUseCase,
    private readonly deleteProduct: DeleteProductUseCase,
    private readonly getProductsByCategory: GetProductsByCategoryUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear un producto' })
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateProductsDto) {
    return this.createProduct.execute(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los productos' })
  findAll() {
    return this.getAllProducts.execute();
  }

  @Get('by-category/:categoryId')
  @ApiOperation({ summary: 'Obtener productos por categoria' })
  getProducts(@Param('categoryId') categoryId: string) {
    return this.getProductsByCategory.execute(categoryId);
  }

  @Get(':productId')
  @ApiOperation({ summary: 'Obtener producto por ID' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({ status: 200, description: 'Producto encontrado' })
  findOne(@Param('productId') productId: string) {
    return this.getProductbyId.execute(productId);
  }

  @Patch(':productId')
  @ApiOperation({ summary: 'Obtener productos por id' })
  update(
    @Param('productId') productId: string,
    @Body() dto: UpdateProductsDto,
  ) {
    return this.updateProduct.execute(productId, dto);
  }

  @Delete(':productId')
  @ApiOperation({ summary: 'Eliminar productos' })
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('productId') productId: string) {
    return this.deleteProduct.execute(productId);
  }
}
