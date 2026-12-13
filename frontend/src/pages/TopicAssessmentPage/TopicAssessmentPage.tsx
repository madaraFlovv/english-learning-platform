import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTopicById } from "../../services/curriculumService";
import { submitTopicAssessment } from "../../services/progressService";
import { ApiError } from "../../services/apiClient";
import styles from "./TopicAssessmentPage.module.css";

const TopicAssessmentPage = () => {
  const { topicId } = useParams();
  const topic = topicId ? getTopicById(topicId) : undefined;
  const assessment = topic?.assessment;
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ score: number; correctAnswers: number; totalQuestions: number; passed: boolean } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!topic || !assessment) return <main className={styles.page}><h1>Тест пока недоступен</h1><Link to="/">Вернуться к маршруту</Link></main>;

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      const response = await submitTopicAssessment(topic.id, answers);
      setResult(response.attempt);
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : "Не удалось сохранить результат. Попробуй ещё раз.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className={styles.page}>
      <Link to={"/topic/" + topic.id} className={styles.back}>← К теме</Link>
      <header className={styles.header}>
        <span className={styles.eyebrow}>ENGLISHLY · ПРОВЕРКА ЗНАНИЙ</span>
        <h1>{result ? "Результат теста" : "Проверка темы: " + topic.title}</h1>
        <p>{result ? "Результат сохранён в твоём профиле." : "Ответь на вопросы, чтобы проверить, насколько хорошо ты усвоил материал."}</p>
      </header>
      {result ? (
        <section className={styles.result}>
          <div className={styles.score}>{result.score}<span>/100</span></div>
          <h2>{result.passed ? "Тема усвоена" : "Стоит повторить материал"}</h2>
          <p>Правильных ответов: {result.correctAnswers} из {result.totalQuestions}.</p>
          <p>{result.passed ? "Отличная работа. Результат сохранён." : "Нужно набрать не менее 75%, чтобы успешно пройти проверку."}</p>
          <div className={styles.actions}>
            <button type="button" onClick={() => { setAnswers({}); setResult(null); setError(null); }}>Пройти ещё раз</button>
            <Link to={"/topic/" + topic.id}>Вернуться к теме</Link>
          </div>
        </section>
      ) : (
        <>
          <div className={styles.questionList}>
            {assessment.questions.map((question, index) => (
              <section className={styles.question} key={question.id}>
                <span className={styles.questionNumber}>ВОПРОС {index + 1}</span>
                <h2>{question.question}</h2>
                <div className={styles.options}>
                  {question.options.map((option) => (
                    <button type="button" key={option} className={answers[question.id] === option ? styles.selected : ""} onClick={() => setAnswers((current) => ({ ...current, [question.id]: option }))}>
                      {option}
                    </button>
                  ))}
                </div>
              </section>
            ))}
          </div>
          {error && <p role="alert">{error}</p>}
          <button type="button" className={styles.submit} disabled={isSubmitting || assessment.questions.some((question) => !answers[question.id])} onClick={handleSubmit}>{isSubmitting ? "Сохраняем результат…" : "Проверить ответы"} <span>→</span></button>
        </>
      )}
    </main>
  );
};
export default TopicAssessmentPage;
