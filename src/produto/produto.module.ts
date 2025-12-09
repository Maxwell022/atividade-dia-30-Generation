import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Produtos } from "./entities/produto.entity";
import { CategoriaModule } from "../categora/categoria.module";
import { ProdutoService } from "./services/produto.service";
import { CategoriaService } from "../categora/services/categoria.service";
import { ProdutoController } from "./controllers/produto.controllers";

@Module({
    imports: [ TypeOrmModule.forFeature([Produtos]), CategoriaModule],
    providers: [ProdutoService, CategoriaService],
    controllers: [ProdutoController],
    exports: [TypeOrmModule],
})

export class produtoModule{}