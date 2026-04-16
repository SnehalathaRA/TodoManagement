import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn,CreateDateColumn, UpdateDateColumn, ManyToMany } from 'typeorm';
import { Users } from '../../users/entities/user.entity';
@Entity({name:'Todo'})
export class Todo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

 @Column()
 description: string;

 @Column({default:true})
 isActive: boolean;

 @CreateDateColumn()
 createdAt: Date;

 @UpdateDateColumn()
 updatedAt: Date;

 @ManyToOne(() => Users,(user:Users)=>user.todos)
 @JoinColumn({ name: 'userId' })
 users: Users;

}