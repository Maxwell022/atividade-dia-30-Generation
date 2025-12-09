import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categorias } from "../../categora/entities/categoria.entity";

@Entity({name: 'tb_produtos'})
export class Produtos {

    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({ name: 'nome', length: 100, nullable: false })
    nome: string;

    @IsNotEmpty()
    @Column('decimal',{ precision: 6, scale: 2, nullable: true })
    preco: number

    @IsNotEmpty()
    @Column({ name: 'descricao', length: 255, nullable: false })
    descricao: string;

    @ManyToOne(() => Categorias, (categoria) => categoria.tipo, {
        onDelete: "CASCADE"
    })
    categoria: Categorias
}