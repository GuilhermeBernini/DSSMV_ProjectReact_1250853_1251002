import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { AppContext } from '../context/AppContext';
import { loadQuestions } from '../services/TriviaApi';
import {
  setCurrentQuestion,
  resetGame,
  setTimeRemaining,
} from '../actions/GameActions';
import { initialState } from '../types';

// Segundos por pergunta (definido no estado inicial, em types/index.js)
const TIME_PER_QUESTION = initialState.timeRemaining;

const QuizScreen = () => {
  // Lê o estado global (Flux) e o estado local deste ecrã
  const { state, dispatch } = useContext(AppContext);
  const { questions, currentQuestionIndex, isLoading, error, timeRemaining } =
    state;
  const [feedback, setFeedback] = useState('');

  // Corre uma vez ao abrir o ecrã: pede as perguntas à API
  useEffect(() => {
    loadQuestions(dispatch);
  }, [dispatch]);

  // Relógio: a cada segundo tira 1 ao tempo; se chegar a 0 conta como errada
  useEffect(() => {
    const playing =
      !isLoading && currentQuestionIndex < questions.length && feedback === '';
    if (!playing) {
      return;
    }
    if (timeRemaining <= 0) {
      setFeedback(
        'Tempo esgotado! Era: ' +
          questions[currentQuestionIndex].correct_answer,
      );
      return;
    }
    const timer = setTimeout(
      () => dispatch(setTimeRemaining(timeRemaining - 1)),
      1000,
    );
    return () => clearTimeout(timer); // cancela se o ecrã mudar antes do segundo acabar
  }, [
    timeRemaining,
    feedback,
    isLoading,
    questions,
    currentQuestionIndex,
    dispatch,
  ]);

  // Enquanto espera pela API, ou se correr mal
  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="white" />
        <Text style={styles.info}>A carregar perguntas...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.info}>Erro: {error}</Text>
      </View>
    );
  }

  if (questions.length === 0) {
    return null;
  }

  // Recomeçar: limpa o estado (Action resetGame) e pede perguntas novas
  const playAgain = () => {
    setFeedback('');
    dispatch(resetGame());
    loadQuestions(dispatch);
  };

  // Já não há mais perguntas: ecrã de fim
  if (currentQuestionIndex >= questions.length) {
    return (
      <View style={styles.container}>
        <Text style={styles.question}>Fim do quiz!</Text>
        <TouchableOpacity style={styles.button} onPress={playAgain}>
          <Text style={styles.buttonText}>Jogar outra vez</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Pergunta atual + respostas baralhadas (a certa não fica sempre em 1.º)
  const question = questions[currentQuestionIndex];
  const answers = [
    question.correct_answer,
    ...question.incorrect_answers,
  ].sort();
  const answered = feedback !== '';

  const onAnswer = answer => {
    if (answered) {
      return; // só se pode responder uma vez
    }
    if (answer === question.correct_answer) {
      setFeedback('Certo!');
    } else {
      setFeedback('Errado! Era: ' + question.correct_answer);
    }
  };

  // Avança: muda o índice e repõe o tempo no estado (duas Actions)
  const nextQuestion = () => {
    setFeedback('');
    dispatch(setTimeRemaining(TIME_PER_QUESTION));
    dispatch(setCurrentQuestion(currentQuestionIndex + 1));
  };

  // Barra do tempo: largura em % do tempo que falta, vermelha nos últimos 5 s
  const timePercent = (timeRemaining / TIME_PER_QUESTION) * 100;
  const timeColor = timeRemaining <= 5 ? '#ff7675' : '#00b894';

  // O que aparece no ecrã
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.counter}>
          Pergunta {currentQuestionIndex + 1} de {questions.length}
        </Text>
        <Text style={[styles.counter, { color: timeColor }]}>
          {timeRemaining}s
        </Text>
      </View>
      <View style={styles.timerBar}>
        <View
          style={[
            styles.timerFill,
            { width: `${timePercent}%`, backgroundColor: timeColor },
          ]}
        />
      </View>

      <Text style={styles.category}>{question.category}</Text>
      <Text style={styles.question}>{question.question}</Text>
      {answers.map(answer => (
        <TouchableOpacity
          key={answer}
          style={styles.button}
          onPress={() => onAnswer(answer)}
        >
          <Text style={styles.buttonText}>{answer}</Text>
        </TouchableOpacity>
      ))}
      <Text style={styles.info}>{feedback}</Text>
      {answered && (
        <TouchableOpacity style={styles.nextButton} onPress={nextQuestion}>
          <Text style={styles.buttonText}>Próxima</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#1e1e2e',
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between' },
  counter: { color: '#aaaaaa', fontSize: 14, marginBottom: 6 },
  timerBar: {
    height: 8,
    backgroundColor: '#2d2d44',
    borderRadius: 4,
    marginBottom: 20,
    overflow: 'hidden',
  },
  timerFill: { height: '100%', borderRadius: 4 },
  category: {
    color: '#a29bfe',
    fontSize: 14,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  question: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#6c5ce7',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  nextButton: {
    backgroundColor: '#00b894',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },
  buttonText: { color: 'white', fontSize: 18, textAlign: 'center' },
  info: { color: 'white', fontSize: 18, textAlign: 'center', marginTop: 20 },
});

export default QuizScreen;
