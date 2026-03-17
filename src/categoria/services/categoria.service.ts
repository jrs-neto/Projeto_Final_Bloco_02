import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Categoria } from '../entities/categoria.entity';
import { ILike, Repository } from 'typeorm';
import { DeleteResult } from 'typeorm/browser';

@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(Categoria)
    private CategoriaRepository: Repository<Categoria>,
  ) {}

  async findAll(): Promise<Categoria[]> {
    return await this.CategoriaRepository.find();
  }

  async create(categoria: Categoria): Promise<Categoria> {
    return await this.CategoriaRepository.save(categoria);
  }

  async findById(id: number): Promise<Categoria> {
    let categoria = await this.CategoriaRepository.findOne({
      where: { id },
    });

    if (!categoria)
      throw new HttpException(
        'Categoria não encontrada!',
        HttpStatus.NOT_FOUND,
      );

    return categoria;
  }

  async findByDescricao(descricao: string): Promise<Categoria[]> {
    return await this.CategoriaRepository.find({
      where: { descricao: ILike(`%${descricao}%`) },
    });
  }

  async update(categoria: Categoria): Promise<Categoria> {
    const buscaCategoria = await this.CategoriaRepository.preload(categoria);

    if (!buscaCategoria) {
      throw new HttpException(
        'Categoria não encontrada!',
        HttpStatus.NOT_FOUND,
      );
    }

    return await this.CategoriaRepository.save(buscaCategoria);
  }

  async delete(id: number): Promise<void> {
    await this.findById(id);
    await this.CategoriaRepository.delete(id);
  }
}
