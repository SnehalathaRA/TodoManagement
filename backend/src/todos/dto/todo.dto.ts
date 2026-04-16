import { PartialType } from '@nestjs/mapped-types';

export class CreateTodoDto {
  title: string;
  description: string;
}

export class UpdateTodoDto extends PartialType(CreateTodoDto) {}