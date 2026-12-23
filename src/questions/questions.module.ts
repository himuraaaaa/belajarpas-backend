import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { QuestionsController } from './questions.controller.js';
import { QuestionsStore } from './questions.store.js';

@Module({
  imports: [AuthModule],
  controllers: [QuestionsController],
  providers: [QuestionsStore],
  exports: [QuestionsStore],
})
export class QuestionsModule {}
