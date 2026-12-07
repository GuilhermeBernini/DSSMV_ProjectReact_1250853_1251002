import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from './src/context/AppContext';
import QuizScreen from './src/screens/QuizScreen';

// Ponto de partida: o AppProvider partilha o estado (Flux) com todos os ecrãs
const App = () => {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar barStyle="light-content" backgroundColor="#1e1e2e" />
        <QuizScreen />
      </AppProvider>
    </SafeAreaProvider>
  );
};

export default App;
