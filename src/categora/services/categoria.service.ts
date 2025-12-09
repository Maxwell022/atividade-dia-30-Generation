import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Categorias } from "../entities/categoria.entity";
import { ILike, Repository } from "typeorm";
import { DeleteResult } from "typeorm/browser";

@Injectable()
export class CategoriaService {
    constructor( 
        @InjectRepository(Categorias)
        private categoriaRepository: Repository<Categorias>){}

    async findAll(): Promise<Categorias[]> {
        return await this.categoriaRepository.find({
            relations: {
                produto: true
            }
        });
    }

    async findById(id: number): Promise<Categorias> {
        const categoria = await this.categoriaRepository.findOne({
            where: { 
                id, 
            },
            relations: { 
                produto: true,
            }
        });
        if (!categoria)
            throw new HttpException('Categoria não encontrada!', HttpStatus.NOT_FOUND);

        return categoria;
    }

    async findByTipo(tipo_produto: string): Promise<Categorias[]> {
        return await this.categoriaRepository.find({
            where: { tipo: ILike(`%${tipo_produto}%`) },
            relations: { produto: true }
        });
    }

    async create(categoria: Categorias): Promise<Categorias> {
        return await this.categoriaRepository.save(categoria);
    }

    async update(categoria: Categorias): Promise<Categorias> {
        const buscaCategoria = await this.findById(categoria.id);

        if (!buscaCategoria || !categoria.id)
            throw new HttpException('Categoria não encontrada!', HttpStatus.NOT_FOUND);

        return await this.categoriaRepository.save(categoria);
    }

    async delete(id: number): Promise<DeleteResult> {
        const buscaCategoria = await this.findById(id);

        if (!buscaCategoria)
            throw new HttpException('Categoria não encontrada!', HttpStatus.NOT_FOUND);

        return await this.categoriaRepository.delete(id);
    }


}