import { ProductOrmEntity } from 'src/modules/products/infrastructure/persistence/typeorm/entities/product-orm.entity';
import {
  PrimaryColumn,
  Entity,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';

@Entity('categories')
export class CategoryOrmEntity {
  @PrimaryColumn('uuid')
  categoryId: string;

  @Column()
  name: string;

  @Column()
  order: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany(() => ProductOrmEntity, (product) => product.category, {
    lazy: true,
  })
  products: ProductOrmEntity[];
}
