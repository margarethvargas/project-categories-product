export class Slug {
  private readonly _slug: string;
  private static readonly REGEX = /^[a-z0-9-]+$/;

  private constructor(slug: string) {
    this._slug = slug;
  }

  static from(slug: string): Slug {
    if (!slug || slug.trim().length === 0) {
      throw new Error('El slug no puede estar vacio');
    }
    if (!Slug.REGEX.test(slug)) {
      throw new Error('El slug solo puede tener minusculas, numeros y guiones');
    }
    return new Slug(slug);
  }

  get value(): string {
    return this._slug;
  }
}
