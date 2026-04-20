import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Category } from './category.entity';
@Entity('notes')
export class Note {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  title: string;
  @Column({ type: 'text' })
  content: string;
  @CreateDateColumn()
  date_created: Date;
  @Column({ default: false })
  is_archived: boolean;
  @ManyToMany(() => Category, (category) => category.notes, {
    cascade: true,
    eager: true,
  })
  @JoinTable({ name: 'note_categories' })
  categories: Category[];
}
