// Caminho do Arquivo: src/tasks/products.service.ts

import { Injectable, NotFoundException } from "@nestjs/common";
import { TaskEntity } from "./entities/task.entity";
import { CreateTaskDto } from "./dto/create-task.dto";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { PaginationResponseDto } from "src/common/dto/pagination-response.dto";
import { UpdateTaskDto } from "./dto/update-task.dto";

interface FindAllOptions {
  page: number;
  limit: number;
}

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(TaskEntity)
    private readonly taskRepository: Repository<TaskEntity>,
  ) {}

  async create(createTaskDto: CreateTaskDto, userId: number): Promise<TaskEntity> {
    const newTask = this.taskRepository.create({
      ...createTaskDto,
       user: { id: userId },
    });
    return await this.taskRepository.save(newTask);
  }

  async findAll(options: FindAllOptions): Promise<PaginationResponseDto<TaskEntity>> {
    const { page, limit } = options;
    const skip = (page - 1) * limit;

    const [data, total] = await this.taskRepository.findAndCount({
      skip,
      take: limit,
      // CORREÇÃO APLICADA AQUI: Garante que a entidade 'user' seja carregada
      relations: ['user'],
      order: {
        createdAt: 'DESC',
      },
    });

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: number): Promise<TaskEntity> {
    const product = await this.taskRepository.findOne({
      where: { id },
      // CORREÇÃO APLICADA AQUI: Garante que a entidade 'user' seja carregada
      relations: ['user'],
    });

    if (!product) {
      throw new NotFoundException(`Task com ID #${id} não encontrado.`);
    }
    return product;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto): Promise<TaskEntity> {
    const product = await this.taskRepository.preload({
      id,
      ...updateTaskDto,
    });
    if (!product) {
      throw new NotFoundException(`Task com ID #${id} não encontrado para atualizar.`);
    }
    return await this.taskRepository.save(product);
  }

  async remove(id: number): Promise<void> {
    const product = await this.findOne(id);
    await this.taskRepository.remove(product);
  }
}
