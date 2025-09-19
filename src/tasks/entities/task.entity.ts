// src/products/entities/product.entity.ts
import { TaskStatus } from 'src/common/enums/task-status.enum';
import { UserEntity } from 'src/users/entities/user.entity';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';

@Entity({ name: 'tasks' }) // Mapeia para uma tabela chamada 'products'
export class TaskEntity {
  @PrimaryGeneratedColumn() // Define como chave primária com auto-incremento
  id: number;

  @Column({ length: 100 }) // Define uma coluna do tipo string (varchar)
  title: string;

  @Column({ length: 100 }) // Define uma coluna decimal para preços
  description: string;

   @Column({
     type: 'enum',
     enum: TaskStatus,
     default: TaskStatus.PENDING, // Todo novo usuário será 'user' por padrão
   })
   status: TaskStatus;


  @CreateDateColumn({ name: 'created_at' }) // Coluna que armazena a data de criação
  createdAt: Date;

  @ManyToOne(() => UserEntity, (user) => user.tasks)
  user: UserEntity
}