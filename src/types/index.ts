
export interface Player {
  id: string;
  name: string;
  score: number;
}

export interface Question {
  category: string;
  type: string;
  difficulty: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

export interface GameState {
  players: Player[];
  questions: Question[];
  currentQuestionIndex: number;
  currentPlayerIndex: number;
  selectedCategory: string;
  selectedDifficulty: string;
  timeRemaining: number;
  isLoading: boolean;
  error: string | null;
}

export const initialState: GameState = {
  players: [],
  questions: [],
  currentQuestionIndex: 0,
  currentPlayerIndex: 0,
  selectedCategory: '',
  selectedDifficulty: 'medium',
  timeRemaining: 30,
  isLoading: false,
  error: null,
};
