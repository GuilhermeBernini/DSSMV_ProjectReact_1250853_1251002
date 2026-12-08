

//initialState->Representa o estado inicial da aplicação
export const initialState = {
  gameStarted: false,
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
