import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { SignupDto, LoginDto } from './auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async signup(data: SignupDto) {
    try {
      const hashedPassword = await bcrypt.hash(data.password, 10);
      data.password = hashedPassword;

      const user: any = await this.usersService.create(data);

      if (!user) {
        return { message: 'User creation failed' };
      }

      const { password, ...result } = user;

      return {
        message: 'User created successfully',
        user: result,
      };

    } catch (error: any) {
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async login(data: LoginDto) {
    try {
      const { identifier, password } = data;

      const user: any = await this.usersService.findByIdentifier(identifier);

      if (!user) {
        return { message: 'User not found' };
      }

      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return { message: 'Wrong password' };
      }

      const payload = {
        email: user.email,
        id: user.id,
        username: user.username,
      };

      const token = this.jwtService.sign(payload);

      return {
        message: 'Login success',
        access_token: token,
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