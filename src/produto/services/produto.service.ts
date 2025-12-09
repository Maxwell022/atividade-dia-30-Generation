import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Produtos } from "../entities/produto.entity";
import { ILike, Repository } from "typeorm";
import { CategoriaService } from "../../categora/services/categoria.service";
import { DeleteResult } from "typeorm/browser";

@Injectable()
export class ProdutoService {
  constructor(
    @InjectRepository(Produtos)
    private produtoRepository: Repository<Produtos>, 
    private categoriaService: CategoriaService
  ) {}

  async findAll(): Promise<Produtos[]> {
    return await this.produtoRepository.find({
      relations: {
        categoria: true
      }
    });
  }

  async findById(id: number): Promise<Produtos> {
    const produto = await this.produtoRepository.findOne({
      where: { id },
      relations: {
        categoria: true
      }
    });

    if (!produto)
      throw new HttpException("Produto não encontrado!", HttpStatus.NOT_FOUND);

    return produto;
  }

 async findAllByNome(nome: string): Promise<Produtos[]> {
        return await this.produtoRepository.find({
            where:{ nome: ILike(`%${nome}%`) },
            relations:{ categoria: true } 
        });
    }

    async create(produto: Produtos): Promise<Produtos> {
        if (produto.categoria){
            const categoria = await this.categoriaService.findById(produto.categoria.id)

            if (!categoria){
                throw new HttpException('Categoria não encontrada!', HttpStatus.NOT_FOUND);
            }
        }
        return await this.produtoRepository.save(produto);
    }

    async update(produto: Produtos): Promise<Produtos> {
        const buscaProduto: Produtos = await this.findById(produto.id);

        if (!buscaProduto || !produto.id) {
            throw new HttpException('Postagem não encontrada!', HttpStatus.NOT_FOUND);
        }

        if (produto.categoria){
            const categoria = await this.categoriaService.findById(produto.categoria.id)

            if (!categoria){
                throw new HttpException('Categoria não encontrada!', HttpStatus.NOT_FOUND);
            }
        }
        return await this.produtoRepository.save(produto);
    }

    async delete(id: number): Promise<DeleteResult> {
        const produto = await this.findById(id);

        if (!produto)
            throw new HttpException('Produto não encontrado!', HttpStatus.NOT_FOUND);

        return await this.produtoRepository.delete(id);
    }

}