export interface QuestionOption {
  text: string;
  score: number;
}

export interface Question {
  id: string;
  text: string;
  options: QuestionOption[];
  weight: number;
  active: boolean;
}

export type PublicQuestion = Omit<Question, 'weight' | 'options'> & {
  options: Array<{ text: string }>;
};
