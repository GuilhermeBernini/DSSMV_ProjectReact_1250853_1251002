export const ActionTypes = {
  SET_GAME_STARTED: 'SET_GAME_STARTED',
  SET_PLAYERS: 'SET_PLAYERS',
  SET_QUESTIONS: 'SET_QUESTIONS',
  SET_CATEGORY: 'SET_CATEGORY',
  SET_DIFFICULTY: 'SET_DIFFICULTY',
  SET_CURRENT_QUESTION: 'SET_CURRENT_QUESTION',
  SET_CURRENT_PLAYER: 'SET_CURRENT_PLAYER',
  SET_TIME_REMAINING: 'SET_TIME_REMAINING',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  RESET_GAME: 'RESET_GAME',
};
export const setGameStarted = isStarted => ({
  type: ActionTypes.SET_GAME_STARTED,
  payload: isStarted,
});

export const setPlayers = players => ({
  type: ActionTypes.SET_PLAYERS,
  payload: players,
});

export const setQuestions = questions => ({
  type: ActionTypes.SET_QUESTIONS,
  payload: questions,
});

export const setCategory = category => ({
  type: ActionTypes.SET_CATEGORY,
  payload: category,
});

export const setDifficulty = difficulty => ({
  type: ActionTypes.SET_DIFFICULTY,
  payload: difficulty,
});

export const setCurrentQuestion = index => ({
  type: ActionTypes.SET_CURRENT_QUESTION,
  payload: index,
});

export const setCurrentPlayer = index => ({
  type: ActionTypes.SET_CURRENT_PLAYER,
  payload: index,
});

export const setTimeRemaining = time => ({
  type: ActionTypes.SET_TIME_REMAINING,
  payload: time,
});

export const setLoading = isLoading => ({
  type: ActionTypes.SET_LOADING,
  payload: isLoading,
});

export const setError = error => ({
  type: ActionTypes.SET_ERROR,
  payload: error,
});

export const resetGame = () => ({
  type: ActionTypes.RESET_GAME,
});
