import { setLoading, setQuestions, setError } from '../actions/GameActions';

// API externa de perguntas (Open Trivia DB)
const BASE_URL = 'https://opentdb.com/api.php';

// Vai buscar perguntas à API (Read do CRUD) e avisa o reducer com dispatch
export const loadQuestions = async (
  dispatch,
  amount = 10,
  difficulty = 'medium',
) => {
  // Antes do pedido: liga o "a carregar" e limpa erros antigos
  dispatch(setLoading(true));
  dispatch(setError(null));

  try {
    // Pedido GET à API; o await espera pela resposta sem bloquear a app
    const url = `${BASE_URL}?amount=${amount}&difficulty=${difficulty}&type=multiple&encode=url3986`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.response_code !== 0) {
      throw new Error('A API não devolveu perguntas');
    }

    // O texto vem codificado (%20...): limpa-o para ficar legível
    const questions = data.results.map(q => ({
      category: decodeURIComponent(q.category),
      question: decodeURIComponent(q.question),
      correct_answer: decodeURIComponent(q.correct_answer),
      incorrect_answers: q.incorrect_answers.map(a => decodeURIComponent(a)),
    }));

    // As perguntas entram no estado global: todos os ecrãs as passam a ver
    dispatch(setQuestions(questions));
  } catch (e) {
    dispatch(setError(e.message));
  } finally {
    // Corre sempre, com ou sem erro: desliga o "a carregar"
    dispatch(setLoading(false));
  }
};
