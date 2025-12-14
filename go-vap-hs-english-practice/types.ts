export interface Question {
  q: string;
  a: number; // Index of correct answer
  ops: string[]; // Options array
}

export interface QuizState {
  questions: Question[];
  currentIndex: number;
  score: number;
  isFinished: boolean;
  userAnswers: (number | null)[]; // Store user choices
}