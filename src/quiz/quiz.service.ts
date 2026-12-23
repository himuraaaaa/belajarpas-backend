import { BadRequestException, Injectable } from '@nestjs/common';
import { QuestionsStore } from '../questions/questions.store.js';
import { SubmitDto } from './dto/submit.dto.js';

@Injectable()
export class QuizService {
  constructor(private readonly questions: QuestionsStore) {}

  publicQuestions() {
    return this.questions.findActive().map(({ id, text, options }) => ({
      id,
      text,
      options: options.map(({ text: optionText }) => ({ text: optionText })),
    }));
  }

  submit(payload: SubmitDto) {
    const active = this.questions.findActive();
    if (payload.answers.length !== active.length) {
      throw new BadRequestException(`answers must contain ${active.length} entries`);
    }

    const ids = payload.answers.map((answer) => answer.questionId);
    if (new Set(ids).size !== ids.length) {
      throw new BadRequestException('answer question IDs must be unique');
    }

    let weightedScore = 0;
    let maximumScore = 0;
    for (const question of active) {
      const answer = payload.answers.find((item) => item.questionId === question.id);
      if (!answer) throw new BadRequestException(`missing answer for question ${question.id}`);
      if (answer.optionIndex >= question.options.length) {
        throw new BadRequestException(`optionIndex out of range for question ${question.id}`);
      }
      const option = question.options[answer.optionIndex];
      weightedScore += question.weight * option.score;
      maximumScore += question.weight * Math.max(...question.options.map((item) => item.score));
    }

    const score = maximumScore === 0 ? 0 : Math.round((weightedScore / maximumScore) * 100);
    const category = score >= 67 ? 'tinggi' : score >= 34 ? 'sedang' : 'rendah';
    const tips = category === 'tinggi'
      ? ['Pertahankan kebiasaan mencari dan memverifikasi informasi kesehatan.']
      : category === 'sedang'
        ? ['Tambah kebiasaan membandingkan sumber dan konsultasi dengan tenaga kesehatan.']
        : ['Verifikasi informasi dari sumber resmi dan konsultasikan keputusan kesehatan dengan profesional.'];

    return { name: payload.name, email: payload.email, score, category, tips };
  }
}
