import { Entity, Column, PrimaryGeneratedColumn, ManyToMany } from 'typeorm';
import { Note } from './note.entity';
@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn()
  id: number;
  @Column({ unique: true })
  name: string;
  @ManyToMany(() => Note, (note) => note.categories, {
    onDelete: 'CASCADE',
  })
  notes: Note[];
}
