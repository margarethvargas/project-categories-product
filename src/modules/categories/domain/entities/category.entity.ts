export class Category {
  categoryId: string;
  name: string;
  order: number;
  createdAt: Date;

  constructor(
    categoryId: string,
    name: string,
    order: number,
    createdAt: Date,
  ) {
    if (!name || name.trim().length === 0) {
      throw new Error('El nombre es obligatorio');
    }
    this.categoryId = categoryId;
    this.name = name;
    this.order = order;
    this.createdAt = createdAt;
  }
  updateName(name: string): void {
    if (name.trim().length < 2) {
      throw new Error('El nombre debe tener al menos dos caracteres');
    }
    this.name = name.trim();
  }
}
