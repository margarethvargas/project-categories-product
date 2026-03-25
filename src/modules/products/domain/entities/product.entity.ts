import { filtrarValores } from 'src/core/helpers';

interface UpdateProductData {
  name?: string;
  description?: string;
  price?: number;
  categoryId?: string | null;
  stock?: number;
}

export class Product {
  productId: string;
  name: string;
  description: string;
  price: number;
  categoryId: string | null;
  isAvailable: boolean;
  stock: number;

  private constructor(
    productId: string,
    name: string,
    description: string,
    price: number,
    categoryId: string | null,
    isAvailable: boolean,
    stock: number,
  ) {
    this.productId = productId;
    this.name = name;
    this.description = description;
    this.price = price;
    this.categoryId = categoryId;
    this.isAvailable = isAvailable;
    this.stock = stock;
  }

  static create(
    productId: string,
    name: string,
    description: string,
    price: number,
    categoryId: string | null,
    isAvailable: boolean,
    stock: number,
  ): Product {
    return new Product(
      productId,
      name,
      description,
      price,
      categoryId,
      isAvailable,
      stock,
    );
  }

  static fromORM(
    productId: string,
    name: string,
    description: string,
    price: number,
    categoryId: string | null,
    isAvailable: boolean,
    stock: number,
  ): Product {
    return new Product(
      productId,
      name,
      description,
      price,
      categoryId,
      isAvailable,
      stock,
    );
  }

  update(data: Partial<UpdateProductData>): void {
    const dataArray = Object.entries(data);

    const dataArrayFiltrados = dataArray.filter(filtrarValores);

    const dataEntity = Object.fromEntries(dataArrayFiltrados);

    Object.assign(this, dataEntity);
  }
}
