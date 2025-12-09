import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { produtoModule } from './produto/produto.module';
import { Produtos } from './produto/entities/produto.entity';
import { Categorias } from './categora/entities/categoria.entity';
import { CategoriaModule } from './categora/categoria.module';

@Module({
  imports: [
      TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'db_loja_games',
      entities: [Produtos, Categorias],
      synchronize: true,
    }),
    produtoModule,
    CategoriaModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
