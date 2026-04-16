import { PartialType } from '@nestjs/mapped-types';

export class CreateProfileDto {
  username: string;
  address: string;
  city: string;
  state: string;
  isActive?: boolean;
}

export class UpdateProfileDto extends PartialType(CreateProfileDto) {}
