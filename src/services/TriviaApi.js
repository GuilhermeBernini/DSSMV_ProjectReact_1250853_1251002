import { setLoading, setQuestions, setError } from '../actions/GameActions';

const BASE_URL = 'https://opentdb.com/api.php';

export const loadQuestions = async (
  dispatch,
  amount = 10,
  difficulty = 'medium',
) => {
  dispatch(setLoading(true));
  dispatch(setError(null));

  try {
    const url = `${BASE_URL}?amount=${amount}&difficulty=${difficulty}&type=multiple&encode=url3986`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.response_code !== 0) {
      throw new Error('A API não devolveu perguntas');
    }

    const questions = data.results.map(q => ({
      category: decodeURIComponent(q.category),
      question: decodeURIComponent(q.question),
      correct_answer: decodeURIComponent(q.correct_answer),
      incorrect_answers: q.incorrect_answers.map(a => decodeURIComponent(a)),
    }));

    dispatch(setQuestions(questions));
  } catch (e) {
    dispatch(setError(e.message));
  } finally {
    dispatch(setLoading(false));
  }
};
