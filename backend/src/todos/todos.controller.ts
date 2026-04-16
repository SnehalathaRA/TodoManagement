import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TodosService } from './todos.service';
// todos.controller.ts
import { CreateTodoDto, UpdateTodoDto } from './dto/todo.dto';
import { Query, Headers, Res } from '@nestjs/common';
import type { Response } from 'express';
import { UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  /*@Post()
  create(@Body() createTodoDto: CreateTodoDto) {
    return this.todosService.create(createTodoDto);
  }*/

  /*@Get()
  findAll() {
    return this.todosService.findAll();
  }*/

  @Get()
  async findAll(
    @Query('page') page: number,
    @Query('limit') limit: number,
    @Headers('authorization') auth: string,
    @Query('isActive') isActive: boolean,
    @Query('search') search: string,
    @Res() res: Response<any>,
    @Headers('x-custom-header') customHeader?: string,
     
    @Headers('x-user-name') userName?: string,
    
  ) {
    console.log("FROM POSTMAN HEADER:", userName);

    const response = await this.todosService.findAll1(
      page,limit,auth,isActive,search,
    );

    
    if (userName) {
      res.setHeader('x-user-name', userName);
    }

    return res.json({
      message: "Data fetched successfully",
      data: response,
      customHeader: customHeader,
    });
  }

  /*@Get()
  findAll(
    @Headers('x-user-name') userName: string,
    @Res() res: Response,
  ) {
    console.log("FROM POSTMAN:", userName);

    res.setHeader('x-user-name', userName);

    return res.json({
      message: "Header received successfully",
      user: userName,
    });
  }*/

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.todosService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTodoDto: UpdateTodoDto) {
    return this.todosService.update(+id, updateTodoDto);
  }

  @Post()
  @UseInterceptors(FileInterceptor('file')) 
  create(@Body() createTodoDto: CreateTodoDto) {
    return this.todosService.create(createTodoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.todosService.update(+id, {
      isActive: false,
    });
  }

  /*@Get('users')
  getUsers(@Headers('authorization') auth: string) {
    const auth=headers['authorization'];
    const customHeader=headers['x-custom-header'];

    return this.todosService.getUsers(aueth,customHeader);
  }*/
}