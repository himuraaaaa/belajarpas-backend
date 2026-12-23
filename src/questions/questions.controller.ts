import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { AdminJwtGuard } from '../auth/admin-jwt.guard.js';
import { CreateQuestionDto, UpdateQuestionDto } from './dto/question.dto.js';
import { QuestionsStore } from './questions.store.js';

@Controller('admin/questions')
@UseGuards(AdminJwtGuard)
export class QuestionsController {
  constructor(private readonly store: QuestionsStore) {}

  @Get()
  findAll() {
    return this.store.findAll();
  }

  @Post()
  create(@Body() body: CreateQuestionDto) {
    return this.store.create(body);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateQuestionDto) {
    const question = this.store.update(id, body);
    if (!question) throw new NotFoundException('Question not found');
    return question;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    if (!this.store.remove(id)) throw new NotFoundException('Question not found');
  }
}
