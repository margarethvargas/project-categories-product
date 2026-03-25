import { CategoryOrmEntity } from 'src/modules/categories/infrastructure/persistence/typeorm/entities/category.orm-entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('products')
export class ProductOrmEntity {
  @PrimaryColumn('uuid')
  productId: string;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column({ name: 'category_id', nullable: true })
  categoryId: string | null;

  @ManyToOne(() => CategoryOrmEntity, (category) => category.products, {
    nullable: true,
    lazy: true,
  })
  @JoinColumn({ name: 'category_id' })
  category: CategoryOrmEntity;

  @Column()
  isAvailable: boolean;

  @Column()
  stock: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
