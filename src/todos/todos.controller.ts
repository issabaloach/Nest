import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { TodosService } from './todos.service';
import { Todo } from './todo.model';

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Get()
  findAll(): Todo[] {
    return this.todosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Todo | undefined {
    return this.todosService.findOne(Number(id));
  }

 @Post()
create(@Body() body: { title: string; completed?: boolean }): Todo {
  return this.todosService.create(body);
}

 

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: Partial<Todo>): Todo | undefined {
    return this.todosService.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.todosService.remove(Number(id));
  }
}
