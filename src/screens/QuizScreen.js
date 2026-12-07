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
import { setCurrentQuestion, resetGame } from '../actions/GameActions';

const QuizScreen = () => {
  // Lê o estado global (Flux) e o estado local deste ecrã
  const { state, dispatch } = useContext(AppContext);
  const { questions, currentQuestionIndex, isLoading, error } = state;
  const [feedback, setFeedback] = useState('');

  // Corre uma vez ao abrir o ecrã: pede as perguntas à API
  useEffect(() => {
    loadQuestions(dispatch);
  }, [dispatch]);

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

  // Avança: a Action muda o índice no estado e o ecrã mostra a pergunta seguinte
  const nextQuestion = () => {
    setFeedback('');
    dispatch(setCurrentQuestion(currentQuestionIndex + 1));
  };

  // O que aparece no ecrã
  return (
    <View style={styles.container}>
      <Text style={styles.counter}>
        Pergunta {currentQuestionIndex + 1} de {questions.length}
      </Text>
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
  counter: { color: '#aaaaaa', fontSize: 14, marginBottom: 6 },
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
