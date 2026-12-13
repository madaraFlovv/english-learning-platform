import styles from "./LessonPage.module.css";
import { Link, useLocation, useParams } from "react-router-dom";
import { getExercisesByLesson, getLessonContent, getLevelById, getLessonById, getTopicById } from "../../services/curriculumService";
import { useProgress } from "../../context/ProgressContext";
import { isLevelUnlocked } from "../../services/levelAccessService";

const LessonPage = () => {
  const { lessonId } = useParams();
  const location = useLocation();
  const { progress } = useProgress();
  const isReferenceMode = new URLSearchParams(location.search).get("source") === "reference";
  const lesson = lessonId ? getLessonById(lessonId) : undefined;

  if (!lesson) {
    return (
      <div className={styles["lesson-page"]}>
        <h1>Урок не найден</h1>
        <p>Похоже, ссылка ведёт на урок, которого нет в программе.</p>
        <Link to="/">Вернуться к маршруту</Link>
      </div>
    );
  }

  const topic = getTopicById(lesson.topicId);
  const level = topic ? getLevelById(topic.levelId) : undefined;
  const topicPath = topic
    ? `/topic/${topic.id}${isReferenceMode ? "?source=reference" : ""}`
    : "/";
  const exercisePath = `/exercise/${lesson.id}${isReferenceMode ? "?source=reference" : ""}`;

  if (level && !isLevelUnlocked(level.id, progress.highestVerifiedLevelId)) {
    return (
      <div className={styles["lesson-page"]}>
        <Link to={topicPath} className={styles["lesson-back-link"]}>← Назад к теме</Link>
        <div className={styles["lesson-empty-state"]}>
          <span className={styles["section-eyebrow"]}>УРОВЕНЬ ЗАКРЫТ</span>
          <h2>Сначала проверь свой уровень</h2>
          <p>Этот урок относится к {level.code}. Пройди короткий входной тест, чтобы открыть материалы.</p>
          <Link to="/placement-test" className={styles["lesson-start-button"]}>Пройти тест <span>→</span></Link>
        </div>
      </div>
    );
  }

  const content = getLessonContent(lesson.id);
  const exerciseCount = getExercisesByLesson(lesson.id).length;
  const sidebarItems = content.filter((block) => block.type === "heading" || block.type === "rule");

  return (
    <div className={styles["lesson-page"]}>
      <Link to={topicPath} className={styles["lesson-back-link"]}>
        <span aria-hidden="true">←</span> К теме {topic?.title ?? "обучения"}
      </Link>

      <header className={styles["lesson-header"]}>
        <div className={styles["lesson-header-info"]}>
          <span className={styles["section-eyebrow"]}>
            {level ? level.code : "ENGLISH"} <span aria-hidden="true">·</span> {topic?.title ?? "УРОК"}
          </span>
          <h1>{lesson.title}</h1>
          <p>{lesson.description}</p>
          <div className={styles["lesson-meta"]}>
            <span>{lesson.estimatedMinutes} минут</span>
            <span>{content.length} учебных блоков</span>
            <span>{exerciseCount} заданий</span>
          </div>
        </div>
        <div className={styles["lesson-header-badge"]}>
          <span>{String(lesson.order).padStart(2, "0")}</span>
          <small>УРОК</small>
        </div>
      </header>

      {content.length > 0 ? (
        <div className={styles["lesson-content"]}>
          <main className={styles["lesson-main"]}>
            {content.map((block, index) => {
              if (block.type === "heading") {
                return (
                  <section className={styles["lesson-section-heading"]} key={index}>
                    <span className={styles["section-eyebrow"]}>ТЕМА УРОКА</span>
                    <h2>{block.text}</h2>
                  </section>
                );
              }

              if (block.type === "paragraph") {
                return (
                  <section className={styles["lesson-intro"]} key={index}>
                    <p>{block.text}</p>
                  </section>
                );
              }

              if (block.type === "rule") {
                return (
                  <section className={styles["lesson-rule-card"]} key={index}>
                    <span className={styles["section-eyebrow"]}>ГЛАВНОЕ ПРАВИЛО</span>
                    <h3>{block.title}</h3>
                    <p>{block.description}</p>
                  </section>
                );
              }

              if (block.type === "example") {
                return (
                  <article className={styles["lesson-example"]} key={index}>
                    <span className={styles["example-label"]}>ПРИМЕР</span>
                    <h3 lang="en">{block.english}</h3>
                    {block.translation && <p>{block.translation}</p>}
                    {block.note && <span className={styles["lesson-example-note"]}>{block.note}</span>}
                  </article>
                );
              }

              return null;
            })}
          </main>

          <aside className={styles["lesson-sidebar"]}>
            <div className={styles["lesson-sidebar-card"]}>
              <span className={styles["section-eyebrow"]}>ПЛАН УРОКА</span>
              <h3>{lesson.title}</h3>
              {sidebarItems.map((block, index) => (
                <div className={styles["lesson-sidebar-item"]} key={index}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {block.type === "heading" ? block.text : block.title}
                </div>
              ))}
              <div className={styles["lesson-sidebar-divider"]} />
              <span className={styles["lesson-duration"]}>Около {lesson.estimatedMinutes} минут</span>
              <span className={styles["lesson-duration"]}>{exerciseCount} заданий для закрепления</span>
            </div>
          </aside>
        </div>
      ) : (
        <div className={styles["lesson-empty-state"]}>
          <span className={styles["section-eyebrow"]}>МАТЕРИАЛ</span>
          <h2>Материал пока готовится</h2>
          <p>Для этого урока скоро появится объяснение и примеры.</p>
        </div>
      )}

      <footer className={styles["lesson-footer"]}>
        <div>
          <span className={styles["section-eyebrow"]}>ЗАКРЕПИМ РЕЗУЛЬТАТ</span>
          <h2>Проверим, как ты понял тему</h2>
          <p>Пройди небольшую практику и сразу увидишь результат с объяснениями.</p>
        </div>
        <Link to={exercisePath} className={styles["lesson-start-button"]}>
          Начать практику <span aria-hidden="true">→</span>
        </Link>
      </footer>
    </div>
  );
};

export default LessonPage;
