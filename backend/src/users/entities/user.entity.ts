import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  OneToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Todo } from '../../todos/entities/todo.entity';
import { Profiles } from '../../profiles/entities/profile.entity';

@Entity({ name: 'users' })
export class Users {
  @PrimaryGeneratedColumn({ name: 'user_id' }) 
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  phone: string;

  @Column()
  password: string;

  @Column({ default: true }) 
  isActive: boolean;

  @CreateDateColumn({ name: 'createdAt' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updatedAt' })
  updatedAt: Date;

  @OneToMany(() => Todo, (todo) => todo.users, { eager: true })
  todos: Todo[];

  @OneToOne(() => Profiles, (profiles) => profiles.user, { eager: true })
  profile: Profiles;
}