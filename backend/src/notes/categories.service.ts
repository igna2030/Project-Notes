import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}
  async createCategory(name: string): Promise<Category> {
    const category = this.categoryRepository.create({ name });
    return await this.categoryRepository.save(category);
  }
  async findAll(): Promise<Category[]> {
    return await this.categoryRepository.find();
  }
  async remove(id: number): Promise<void> {
    const result = await this.categoryRepository.delete({ id });
    if (result.affected === 0) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }
  }
  async findOne(id: number): Promise<Category> {
    const note = await this.categoryRepository.findOneBy({ id });
    if (note === null) {
      throw new NotFoundException(`Note with ID ${id} not found`);
    }
    return note;
  }
}
