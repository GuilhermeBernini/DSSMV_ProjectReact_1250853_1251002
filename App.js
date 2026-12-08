
import React, { useContext } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, AppContext } from './src/context/AppContext';
import QuizScreen from './src/screens/QuizScreen';
// Ponto de partida: o AppProvider partilha o estado (Flux) com todos os ecrãs
const AppContent = () => {
  // Vai buscar o estado global para saber se o jogo já começou
  const { state } = useContext(AppContext);

  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#1e1e2e"
      />

      {state.gameStarted ? (
        <QuizScreen />
      ) : (
        null
      )}
    </>
  );
};

const App = () => {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </SafeAreaProvider>
  );
};

export default App;
