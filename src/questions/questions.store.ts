import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Question } from './question.types.js';

const defaultQuestions: Question[] = [
  { id: 'q1', text: 'Seberapa nyaman Anda mencari informasi kesehatan mandiri?', active: true, weight: 13, options: [{ text: 'Tidak nyaman', score: 0 }, { text: 'Cukup nyaman', score: 1 }, { text: 'Sangat nyaman', score: 2 }] },
  { id: 'q2', text: 'Seberapa rutin Anda memeriksa sumber informasi sebelum dipercaya?', active: true, weight: 13, options: [{ text: 'Jarang', score: 0 }, { text: 'Kadang-kadang', score: 1 }, { text: 'Selalu', score: 2 }] },
  { id: 'q3', text: 'Apakah Anda memahami risiko dari informasi kesehatan yang tidak terverifikasi?', active: true, weight: 13, options: [{ text: 'Belum', score: 0 }, { text: 'Cukup', score: 1 }, { text: 'Ya', score: 2 }] },
  { id: 'q4', text: 'Seberapa sering Anda berkonsultasi dengan tenaga kesehatan profesional?', active: true, weight: 12, options: [{ text: 'Jarang', score: 0 }, { text: 'Kadang-kadang', score: 1 }, { text: 'Sering', score: 2 }] },
  { id: 'q5', text: 'Apakah Anda membandingkan beberapa sumber saat membuat keputusan kesehatan?', active: true, weight: 12, options: [{ text: 'Tidak', score: 0 }, { text: 'Kadang', score: 1 }, { text: 'Ya', score: 2 }] },
  { id: 'q6', text: 'Seberapa percaya Anda pada klaim kesehatan yang viral di media sosial?', active: true, weight: 12, options: [{ text: 'Sangat percaya', score: 0 }, { text: 'Cukup percaya', score: 1 }, { text: 'Tidak mudah percaya', score: 2 }] },
  { id: 'q7', text: 'Apakah Anda mampu membedakan fakta dan opini dalam artikel kesehatan?', active: true, weight: 12, options: [{ text: 'Belum', score: 0 }, { text: 'Cukup', score: 1 }, { text: 'Ya', score: 2 }] },
  { id: 'q8', text: 'Seberapa siap Anda mencari bantuan profesional jika gejala memburuk?', active: true, weight: 13, options: [{ text: 'Belum siap', score: 0 }, { text: 'Cukup siap', score: 1 }, { text: 'Siap', score: 2 }] },
];

@Injectable()
export class QuestionsStore {
  private questions = defaultQuestions;

  findAll() {
    return this.questions;
  }

  findActive() {
    return this.questions.filter((question) => question.active);
  }

  create(input: Omit<Question, 'id'>) {
    const question = { ...input, id: randomUUID() };
    this.questions.push(question);
    return question;
  }

  update(id: string, input: Partial<Omit<Question, 'id'>>) {
    const index = this.questions.findIndex((question) => question.id === id);
    if (index === -1) return undefined;
    this.questions[index] = { ...this.questions[index], ...input };
    return this.questions[index];
  }

  remove(id: string) {
    const index = this.questions.findIndex((question) => question.id === id);
    if (index === -1) return false;
    this.questions.splice(index, 1);
    return true;
  }
}
