import { Body, Controller, Get, Post } from '@nestjs/common';
import { SubmitDto } from './dto/submit.dto.js';
import { QuizService } from './quiz.service.js';

@Controller()
export class QuizController {
  constructor(private readonly quiz: QuizService) {}

  @Get('questions')
  questions() {
    return this.quiz.publicQuestions();
  }

  @Post('submit')
  submit(@Body() body: SubmitDto) {
    return this.quiz.submit(body);
  }
}
