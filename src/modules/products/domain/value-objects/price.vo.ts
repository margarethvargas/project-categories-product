export class Price {
  private readonly _price: number;

  private constructor(price: number) {
    this._price = price;
  }
  static from(price: number): Price {
    if (price < 0) {
      throw new Error('El precio no puede ser negativo');
    }
    if (price === 0) {
      throw new Error('El precio no puede ser cero.');
    }
    return new Price(price);
  }

  get value(): number {
    return this._price;
  }
}
