import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put } from "@nestjs/common";
import { ProdutoService } from "../services/produto.service";
import { Produtos } from "../entities/produto.entity";
import { DeleteResult } from "typeorm";

@Controller("/produtos")
export class ProdutoController {
  constructor(private readonly produtoService: ProdutoService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(): Promise<Produtos[]> {
    return this.produtoService.findAll();
  }

  @Get("/:id")
  @HttpCode(HttpStatus.OK)
  findById(@Param("id") id: number): Promise<Produtos> {
    return this.produtoService.findById(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() produto: Produtos): Promise<Produtos> {
    return this.produtoService.create(produto);
  }

  @Put()
  @HttpCode(HttpStatus.OK)
  update(@Body() produto: Produtos): Promise<Produtos> {
    return this.produtoService.update(produto);
  }

  @Delete("/:id")
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param("id") id: number): Promise<DeleteResult> {
    return this.produtoService.delete(id);
  }
}