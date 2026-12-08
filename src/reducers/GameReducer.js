import { ActionTypes } from '../actions/GameActions';
import { initialState } from '../types';

export const GameReducer = (state = initialState, action) => {
  switch (action.type) {
    case ActionTypes.SET_GAME_STARTED:
      return {
        ...state,
        gameStarted: action.payload,
      };
    case ActionTypes.SET_PLAYERS:
      return {
        ...state,
        players: action.payload,
      };

    case ActionTypes.SET_QUESTIONS:
      return {
        ...state,
        questions: action.payload,
      };

    case ActionTypes.SET_CATEGORY:
      return {
        ...state,
        selectedCategory: action.payload,
      };

    case ActionTypes.SET_DIFFICULTY:
      return {
        ...state,
        selectedDifficulty: action.payload,
      };

    case ActionTypes.SET_CURRENT_QUESTION:
      return {
        ...state,
        currentQuestionIndex: action.payload,
      };

    case ActionTypes.SET_CURRENT_PLAYER:
      return {
        ...state,
        currentPlayerIndex: action.payload,
      };

    case ActionTypes.SET_TIME_REMAINING:
      return {
        ...state,
        timeRemaining: action.payload,
      };

    case ActionTypes.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };

    case ActionTypes.SET_ERROR:
      return {
        ...state,
        error: action.payload,
      };

    case ActionTypes.RESET_GAME:
      return initialState;

    default:
      return state;
  }
};
