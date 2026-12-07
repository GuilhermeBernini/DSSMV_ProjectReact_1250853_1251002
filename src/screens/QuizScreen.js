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

  // Pergunta atual + respostas baralhadas (a certa não fica sempre em 1.º)
  const question = questions[currentQuestionIndex];
  const answers = [
    question.correct_answer,
    ...question.incorrect_answers,
  ].sort();

  const onAnswer = answer => {
    if (answer === question.correct_answer) {
      setFeedback('Certo!');
    } else {
      setFeedback('Errado! Era: ' + question.correct_answer);
    }
  };

  // O que aparece no ecrã: um botão por cada resposta
  return (
    <View style={styles.container}>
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
  buttonText: { color: 'white', fontSize: 18, textAlign: 'center' },
  info: { color: 'white', fontSize: 18, textAlign: 'center', marginTop: 20 },
});

export default QuizScreen;
