import React, { createContext, useReducer } from 'react';
import { GameReducer } from '../reducers/GameReducer';
import { initialState } from '../state';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(GameReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};
