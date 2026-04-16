import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProfilesModule } from './profiles/profiles.module';
import { UsersModule } from './users/users.module';
import { UsersService } from './users/users.service';
import * as path from 'path';
import { Users} from './users/entities/user.entity';
import { AuthModule } from './auth/auth.module';
import { TodosModule } from './todos/todos.module';
import { AuthService } from './auth/auth.service';
import { Profiles } from './profiles/entities/profile.entity';
@Module({
  imports: [
    AuthModule, 
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'nestjs_db',
      autoLoadEntities: true,
      synchronize: false,
    }),
    ProfilesModule,
    UsersModule,
    AuthModule,
    TodosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}