import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Profiles } from './entities/profile.entity';
import { Repository, Like } from 'typeorm';

@Injectable()
export class ProfilesService {
  constructor(
    @InjectRepository(Profiles)
    private profileRepo: Repository<Profiles>,
  ) {}

  async create(data: any) {
    try {
      return await this.profileRepo.save(data);
    } catch (error: any) {
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async findAll(
    page: number = 1,
    limit: number = 5,
    isActive?: boolean,
    search?: string,
  ) {
    try {
      const skip = (page - 1) * limit;
      const where: any = {};

      if (isActive !== undefined) {
        where.isActive = isActive;
      }

      if (search) {
        where.username = Like(`%${search}%`);
      }

      const records = await this.profileRepo.find({
        where,
        skip,
        take: limit,
        order: { createdAt: 'DESC' },
      });

      const total = await this.profileRepo.count({ where });

      return {
        data: {
          records,
          total,
          limit,
          page,
        },
        success: true,
        message: 'successfully fetched profiles',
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
      return await this.profileRepo.findOne({ where: { id } });
    } catch (error: any) {
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async update(id: number, data: any) {
    try {
      const result = await this.profileRepo.update(id, data);

      if (result.affected === 0) {
        return { message: 'Profile not found' };
      }

      return {
        message: 'Profile updated successfully',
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
      const result = await this.profileRepo.update(id, { isActive: false });

      if (result.affected === 0) {
        return { message: 'Profile not found' };
      }

      return {
        message: 'Profile deleted successfully',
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