import { Injectable } from '@nestjs/common';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto';
import { Repository, Like } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly userRepo: Repository<Users>,
  ) {}

  async findAll(
    page: number = 1,
    limit: number = 5,
    isActive?: boolean,
    search?: string,
    auth?: string,
  ) {
    try {
      console.log(isActive);
      console.log(typeof(isActive));

      const skip = (page - 1) * limit;
      const where: any = {};

      where.isActive = isActive;

      if (search) {
        where.username = Like(`%${search}%`);
        where.email = Like(`%${search}%`);
        where.phone = Like(`%${search}%`);
        where.id = Like(`%${search}%`);
      }

      const records = await this.userRepo.find({
        where,
        skip,
        take: limit,
        order: { createdAt: 'DESC' },
        relations: ['profile']   
      });

      const total = await this.userRepo.count({ where });

      return {
        data: {
          records,
          total,
          limit,
          page,
        },
        success: true,
        message: 'successfully fetched users',
      };

    } catch (error: any) {
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async findOne(id: number) {
    try {
      const data = await this.userRepo.findOne({
        where: { id },

        relations: ['profile']
      });

      return {
        success: true,
        message: data ? `found the user with id: ${id}` : "could not find the user",
        data
      };

    } catch (error: any) {
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async create(createUserDto: CreateUserDto) {
    try {
      return await this.userRepo.save(createUserDto);
    } catch (error: any) {
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async findByIdentifier(identifier: string) {
    try {
      return await this.userRepo.findOne({
        where: [
          { email: identifier },
          { username: identifier },
          { phone: identifier },
        ],
      });
    } catch (error: any) {
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      const result = await this.userRepo.update(id, updateUserDto);

      if (result.affected === 0) {
        return { message: 'User not found' };
      }

      return {
        message: 'User updated successfully',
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
      const result = await this.userRepo.update(id, { isActive: false });

      if (result.affected === 0) {
        return { message: 'User not found' };
      }

      return {
        message: 'User deleted successfully',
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