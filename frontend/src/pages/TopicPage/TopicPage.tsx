import styles from "./TopicPage.module.css";
import { Link, useLocation, useParams } from "react-router-dom";
import { getLevelById, getLessonsByTopic, getTopicById } from "../../services/curriculumService";
import { useProgress } from "../../context/ProgressContext";
import { isLevelUnlocked } from "../../services/levelAccessService";
import { topicReference } from "../../data/topicReference";
import { getTopicAssessment } from "../../data/topicAssessments";

const TopicPage = () => {
  const { progress } = useProgress();
  const { topicId } = useParams();
  const location = useLocation();
  const isReferenceMode = new URLSearchParams(location.search).get("source") === "reference";
  const topic = topicId ? getTopicById(topicId) : undefined;

  if (!topic) return <div className={styles["topic-page"]}><h1>Тема не найдена</h1><p>Такой темы нет в справочнике.</p><Link to="/reference">Открыть справочник</Link></div>;

  const level = getLevelById(topic.levelId);
  if (!isReferenceMode && level && !isLevelUnlocked(level.id, progress.highestVerifiedLevelId)) {
    return <div className={styles["topic-page"]}><h1>Уровень закрыт</h1><p>Пройди входной тест, чтобы открыть материалы уровня {level.code}.</p><Link to="/placement-test">Пройти тест</Link><Link to="/">Вернуться к маршруту</Link></div>;
  }

  const lessons = getLessonsByTopic(topic.id);
  const reference = topicReference[topic.id];
  const getLessonStatus = (lessonId: string) => progress.lessonProgress.find((item) => item.lessonId === lessonId)?.status ?? "not-started";
  const completedLessonsCount = lessons.filter((lesson) => getLessonStatus(lesson.id) === "completed").length;
  const topicProgress = lessons.length > 0 ? Math.round((completedLessonsCount / lessons.length) * 100) : 0;

  return (
    <div className={styles["topic-page"]}>
      <Link to={isReferenceMode ? "/reference" : "/"} className={styles["topic-back-link"]}><span aria-hidden="true">←</span> {isReferenceMode ? "К справочнику" : "К маршруту"}</Link>
      <header className={styles["topic-header"]}>
        <div>
          <span className={styles["section-eyebrow"]}>{isReferenceMode ? "СПРАВОЧНИК" : level ? level.code + " · " + level.title : "ENGLISH REFERENCE"}</span>
          <h1>{topic.title}</h1>
          <p>{topic.description}</p>
        </div>
        <div className={styles["topic-header-badge"]}><span>{lessons.length}</span><span>Уроков</span></div>
      </header>

      {reference ? (
        <section className={styles.referenceSection}>
          <div className={styles.referenceIntro}>
            <span className={styles["section-eyebrow"]}>ОБЪЯСНЕНИЕ ТЕМЫ</span>
            <p>{reference.introduction}</p>
          </div>
          <div className={styles.referenceSections}>
            {reference.sections.map((item, index) => (
              <article className={styles.referenceCard} key={item.title}>
                <div className={styles.referenceCardHeading}><span>{String(index + 1).padStart(2, "0")}</span><h2>{item.title}</h2></div>
                <p className={styles.referenceExplanation}>{item.explanation}</p>
                <div className={styles.referenceExamples}>
                  {item.examples.map((example) => (
                    <div className={styles.referenceExample} key={example.english}>
                      <strong lang="en">{example.english}</strong>
                      <span>{example.russian}</span>
                      {example.note && <small>{example.note}</small>}
                    </div>
                  ))}
                </div>
                {item.tip && <p className={styles.referenceTip}><strong>Запомни:</strong> {item.tip}</p>}
              </article>
            ))}
          </div>
        </section>
      ) : <section className={styles.referenceIntro}><p>Материал по этой теме готовится. Ниже доступны уроки раздела.</p></section>}

      {getTopicAssessment(topic.id) && (
        <section className={styles.topicOverview}>
          <div className={styles["topic-overview-heading"]}>
            <div><span className={styles["section-eyebrow"]}>ПРОВЕРЬ СЕБЯ</span><h2>Тест по теме</h2></div>
            <span className={styles["topic-overview-percentage"]}>{getTopicAssessment(topic.id)?.questions.length} вопроса</span>
          </div>
          <p>Проверь, насколько хорошо ты понял материал. Для успешного результата нужно набрать не менее 75%.</p>
          <Link to={"/topic/" + topic.id + "/test"} className={styles["topic-lesson-arrow"]}>Пройти тест →</Link>
        </section>
      )}

      <section className={styles.topicOverview}>
        <div className={styles["topic-overview-heading"]}>
          <div><span className={styles["section-eyebrow"]}>ТВОЙ ПРОГРЕСС</span><h2>Прогресс по теме</h2></div>
          <span className={styles["topic-overview-percentage"]}>{topicProgress}%</span>
        </div>
        <div className={styles["topic-overview-track"]}><div className={styles["topic-overview-fill"]} style={{ width: topicProgress + "%" }} /></div>
        <span className={styles["topic-overview-caption"]}>{completedLessonsCount} из {lessons.length} уроков завершено</span>
      </section>

      <section className={styles["topic-lessons-section"]}>
        <div className={styles["topic-lessons-heading"]}><div><span className={styles["section-eyebrow"]}>ЗАКРЕПЛЕНИЕ</span><h2>Уроки и практика</h2></div><span>{lessons.length} уроков</span></div>
        {lessons.length > 0 ? (
          <div className={styles["topic-lessons-list"]}>
            {lessons.map((lesson, index) => {
              const status = getLessonStatus(lesson.id);
              const cardClass = [styles["topic-lesson-card"], styles[status + "-lesson"]].filter(Boolean).join(" ");
              const statusClass = [styles["topic-lesson-status"], styles[status + "-label"]].filter(Boolean).join(" ");
              const statusLabel = status === "completed" ? "Завершено" : status === "in-progress" ? "В процессе" : "Не начато";
              return (
                <Link key={lesson.id} to={"/lesson/" + lesson.id + (isReferenceMode ? "?source=reference" : "")} className={cardClass}>
                  <div className={styles["topic-lesson-number"]}>{String(index + 1).padStart(2, "0")}</div>
                  <div className={styles["topic-lesson-content"]}>
                    <div className={styles["topic-lesson-title-row"]}><h3>{lesson.title}</h3><span className={statusClass}>{statusLabel}</span></div>
                    <p>{lesson.description}</p>
                    <span className={styles["topic-lesson-duration"]}>{lesson.estimatedMinutes} мин</span>
                  </div>
                  <span className={styles["topic-lesson-arrow"]} aria-hidden="true">→</span>
                </Link>
              );
            })}
          </div>
        ) : <div className={styles["topic-empty-state"]}><h3>Уроков пока нет</h3><p>Материалы для этой темы скоро появятся.</p></div>}
      </section>
    </div>
  );
};
export default TopicPage;
