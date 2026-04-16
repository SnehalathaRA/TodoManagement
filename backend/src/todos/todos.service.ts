import { Injectable } from '@nestjs/common';
import { CreateTodoDto, UpdateTodoDto } from './dto/todo.dto';
import { Todo } from './entities/todo.entity';
import { Repository, Like } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class TodosService {

  constructor(
    @InjectRepository(Todo)
    private readonly todoRepo: Repository<Todo>,
  ) { }

  create(data: CreateTodoDto) {
    try {
      return this.todoRepo.save({
        ...data,
        isActive: true,
      });
    } catch (error: any) {
      return {
        message: 'Error creating todo',
        error: error.message,
      };
    }
  }

  findOne(id: number) {
    try {
      return this.todoRepo.findOneBy({ id });
    } catch (error: any) {
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async update(id: number, data: Partial<Todo>) {
    try {
      const result = await this.todoRepo.update(id, data);

      if (result.affected === 0) {
        return { message: 'Todo not found' };
      }

      return {
        message: 'Todo updated successfully',
      };

    } catch (error: any) {
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async remove(id: number) {
    try {
      const result = await this.todoRepo.update(id, { isActive: false });

      if (result.affected === 0) {
        return { message: 'Todo not found' };
      }

      return {
        message: 'Todo deleted successfully',
      };

    } catch (error: any) {
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async findAll1(
    page: number,
    limit: number,
    auth: string,
    isActive: boolean,
    search: string
  ) {
    try {
      console.log("AUTH HEADER:", auth);

      page = page || 1;
      limit = limit || 2;

      const skip = (page - 1) * limit;
      const where: any = {};

      if (isActive !== undefined) {
        where.isActive = true;
      }

      if (search) {
        where.title = Like(`%${search}%`);
      }

      const response = await this.todoRepo.find({
        // where,
        skip: skip,
        take: limit,
        order: { createdAt: 'DESC' },
      });

      let data: any = {};

      data.records = response;
      data.total = await this.todoRepo.count({ where: { isActive: true } });
      data.limit = limit;
      data.page = page;

      return {
        data,
        success: true,
        message: "successfully fetched todos"
      };

    } catch (error: any) {
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }
}