
export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}

export enum AppState {
  INITIAL = 'INITIAL',
  QUIZ = 'QUIZ',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
  MAIN_SITE = 'MAIN_SITE'
}

export interface UserAnswers {
  [key: number]: string;
}
