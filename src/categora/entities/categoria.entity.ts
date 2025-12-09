import { IsNotEmpty } from "class-validator";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Produtos } from "../../produto/entities/produto.entity";

@Entity({ name: 'tb_categorias'})
export class Categorias{
    
    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({length: 255, nullable: false})
    tipo: string 

    @IsNotEmpty()
    @Column({ length: 255, nullable: false })
    descricao: string

    @OneToMany(() => Produtos, (produto) => produto.categoria)
    produto: Produtos[]
}