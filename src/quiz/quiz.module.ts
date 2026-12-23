import { Module } from '@nestjs/common';
import { QuestionsModule } from '../questions/questions.module.js';
import { QuizController } from './quiz.controller.js';
import { QuizService } from './quiz.service.js';

@Module({
  imports: [QuestionsModule],
  controllers: [QuizController],
  providers: [QuizService],
})
export class QuizModule {}
