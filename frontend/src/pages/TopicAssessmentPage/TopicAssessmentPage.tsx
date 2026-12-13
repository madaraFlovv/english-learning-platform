import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTopicById } from "../../services/curriculumService";
import { getTopicAssessment } from "../../data/topicAssessments";
import styles from "./TopicAssessmentPage.module.css";

const TopicAssessmentPage = () => {
  const { topicId } = useParams();
  const topic = topicId ? getTopicById(topicId) : undefined;
  const assessment = topicId ? getTopicAssessment(topicId) : undefined;
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isFinished, setIsFinished] = useState(false);

  if (!topic || !assessment) return <main className={styles.page}><h1>Тест пока недоступен</h1><Link to="/">Вернуться к маршруту</Link></main>;

  const correctCount = assessment.questions.filter((question) => answers[question.id] === question.correctAnswer).length;
  const score = Math.round((correctCount / assessment.questions.length) * 100);

  return (
    <main className={styles.page}>
      <Link to={"/topic/" + topic.id} className={styles.back}>← К теме</Link>
      <header className={styles.header}>
        <span className={styles.eyebrow}>ENGLISHLY · ПРОВЕРКА ЗНАНИЙ</span>
        <h1>{isFinished ? "Результат теста" : "Проверка темы: " + topic.title}</h1>
        <p>{isFinished ? "Проверь ответы и повтори объяснения, если допустил ошибки." : "Ответь на вопросы, чтобы проверить, насколько хорошо ты усвоил материал."}</p>
      </header>
      {isFinished ? (
        <section className={styles.result}>
          <div className={styles.score}>{score}<span>/100</span></div>
          <h2>{score >= 75 ? "Тема усвоена" : "Стоит повторить материал"}</h2>
          <p>Правильных ответов: {correctCount} из {assessment.questions.length}.</p>
          <div className={styles.actions}>
            <button type="button" onClick={() => { setAnswers({}); setIsFinished(false); }}>Пройти ещё раз</button>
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
          <button type="button" className={styles.submit} disabled={assessment.questions.some((question) => !answers[question.id])} onClick={() => setIsFinished(true)}>Проверить ответы <span>→</span></button>
        </>
      )}
    </main>
  );
};
export default TopicAssessmentPage;
