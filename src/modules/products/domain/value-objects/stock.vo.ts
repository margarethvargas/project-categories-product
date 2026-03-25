export class Stock {
  private readonly _stock: number;

  private constructor(stock: number) {
    this._stock = stock;
  }

  static from(stock: number): Stock {
    if (stock < 0) {
      throw new Error('El stock no puede ser negativo');
    }
    if (!Number.isInteger(stock)) {
      throw new Error('El stock debe ser un numero entero');
    }
    return new Stock(stock);
  }

  get value(): number {
    return this._stock;
  }
}
