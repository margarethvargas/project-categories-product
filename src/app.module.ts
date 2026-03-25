import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoryOrmEntity } from './modules/categories/infrastructure/persistence/typeorm/entities/category.orm-entity';
import { CategoriesModule } from './modules/categories/categories.module';
import { ProductOrmEntity } from './modules/products/infrastructure/persistence/typeorm/entities/product-orm.entity';
import { ProductsModule } from './modules/products/products.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USER'),
        password: config.get<string>('DB_PASS'),
        database: config.get<string>('DB_NAME'),
        entities: [CategoryOrmEntity, ProductOrmEntity],
        synchronize: true,
        logging: true,
      }),
    }),
    CategoriesModule,
    ProductsModule,
  ],
})
export class AppModule {}
