import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";

import { getExercisesByLesson, getLevelById, getLessonById, getTopicById } from "../../services/curriculumService";
import { useProgress } from "../../context/ProgressContext";
import { isLevelUnlocked } from "../../services/levelAccessService";
import { ApiError } from "../../services/apiClient";
import { checkLessonExerciseAnswer, type ExerciseCheckResult } from "../../services/progressService";

import styles from "./ExercisePage.module.css";

const ExercisePageContent = () => {
  const { lessonId } = useParams();
  const location = useLocation();
  const sourceSuffix = new URLSearchParams(location.search).get("source") === "reference" ? "?source=reference" : "";
  const { completeLesson, progress: userProgress } = useProgress();

  const lesson = lessonId ? getLessonById(lessonId) : undefined;

  const questions = lessonId ? getExercisesByLesson(lessonId) : [];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkResult, setCheckResult] = useState<ExerciseCheckResult | null>(null);
  const [isCheckingAnswer, setIsCheckingAnswer] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [isSavingResult, setIsSavingResult] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  if (!lesson) {
    return (
      <div className={styles["exercise-page"]}>
        <div className={styles["exercise-result"]}>
          <span className={styles["section-eyebrow"]}>ERROR</span>
          <h1>Lesson not found</h1>
          <p>We couldn't find the lesson you're looking for.</p>

          <Link to="/" className={styles["exercise-primary-button"]}>
            Back to roadmap
            <span>→</span>
          </Link>
        </div>
      </div>
    );
  }

  const lessonTopic = getTopicById(lesson.topicId);
  const lessonLevel = lessonTopic
    ? getLevelById(lessonTopic.levelId)
    : undefined;

  if (lessonLevel && !isLevelUnlocked(lessonLevel.id, userProgress.highestVerifiedLevelId)) {
    return (
      <div className={styles["exercise-page"]}>
        <div className={styles["exercise-result"]}>
          <span className={styles["section-eyebrow"]}>LEVEL LOCKED</span>
          <h1>This lesson is not unlocked yet</h1>
          <p>Complete the placement test to access {lessonLevel.code} lessons.</p>
          <Link to="/placement-test" className={styles["exercise-primary-button"]}>
            Take placement test
            <span>→</span>
          </Link>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className={styles["exercise-page"]}>
        <Link to={`/lesson/${lesson.id}${sourceSuffix}`} className={styles["exercise-back-link"]}>
          ← Back to lesson
        </Link>

        <div className={styles["exercise-result"]}>
          <span className={styles["section-eyebrow"]}>PRACTICE</span>
          <h1>Exercises coming soon</h1>
          <p>
            Exercises for "{lesson.title}" haven't been added yet. Check back
            later.
          </p>

          <Link to={`/lesson/${lesson.id}${sourceSuffix}`} className={styles["exercise-primary-button"]}>
            Back to lesson
            <span>→</span>
          </Link>
        </div>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className={styles["exercise-page"]}>
        <div className={styles["exercise-result"]}>
          <span className={styles["section-eyebrow"]}>LESSON COMPLETED</span>

          <div className={styles["result-score"]}>
            {score}
            <span> / {questions.length}</span>
          </div>

          <h1>Practice completed!</h1>

          <p>
            You answered {score} out of {questions.length} questions correctly.
          </p>

          <div className={styles["result-progress"]}>
            <div
              className={styles["result-progress-fill"]}
              style={{ width: `${(score / questions.length) * 100}%` }}
            />
          </div>

          <Link to="/" className={styles["exercise-primary-button"]}>
            Back to roadmap
            <span>→</span>
          </Link>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  if (!question) {
    return (
      <div className={styles["exercise-result"]}>
        <h1>Something went wrong</h1>
        <p>We couldn't load this question.</p>
        <Link to={`/lesson/${lesson.id}${sourceSuffix}`} className={styles["exercise-primary-button"]}>
          Back to lesson
          <span>→</span>
        </Link>
      </div>
    );
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const isCorrect = checkResult?.isCorrect ?? false;

  const handleCheckAnswer = async () => {
    if (!selectedAnswer?.trim() || isAnswered || isCheckingAnswer) return;
    setIsCheckingAnswer(true);
    setSaveError(null);
    try {
      const response = await checkLessonExerciseAnswer(lesson.id, question.id, selectedAnswer);
      setAnswers((previous) => ({ ...previous, [question.id]: selectedAnswer }));
      setCheckResult(response.result);
      setIsAnswered(true);
      if (response.result.isCorrect) setScore((previousScore) => previousScore + 1);
    } catch (error) {
      setSaveError(error instanceof ApiError ? error.message : "Не удалось проверить ответ. Попробуй ещё раз.");
    } finally {
      setIsCheckingAnswer(false);
    }
  };

  const handleNextQuestion = async () => {
    if (currentQuestion === questions.length - 1) {
      setIsSavingResult(true);
      setSaveError(null);
      try {
        const result = await completeLesson(lesson.id, answers);
        setScore(result.correctAnswers);
        setIsFinished(true);
      } catch (error) {
        if (error instanceof ApiError && error.status === 0) {
          setSaveError("Не удалось связаться с сервером. Проверь подключение к интернету и попробуй ещё раз.");
        } else if (error instanceof ApiError && error.status === 401) {
          setSaveError("Сессия истекла. Войди в аккаунт и попробуй завершить упражнение ещё раз.");
        } else if (error instanceof ApiError) {
          setSaveError(error.message);
        } else {
          setSaveError("Не удалось сохранить результат. Попробуй ещё раз.");
        }
      } finally {
        setIsSavingResult(false);
      }
      return;
    }

    setCurrentQuestion((previousQuestion) => previousQuestion + 1);
    setSelectedAnswer(null);
    setCheckResult(null);
    setIsAnswered(false);
  };

  return (
    <div className={styles["exercise-page"]}>
      <Link to={`/lesson/${lesson.id}${sourceSuffix}`} className={styles["exercise-back-link"]}>
        ← Back to lesson
      </Link>

      <div className={styles["exercise-container"]}>
        <header className={styles["exercise-header"]}>
          <div>
            <span className={styles["section-eyebrow"]}>GRAMMAR PRACTICE</span>
            <h1>{lesson.title}</h1>
            <p>
              {question.type === "multiple-choice"
                ? "Choose the correct answer to complete the sentence."
                : "Type the correct form of the verb."}
            </p>
          </div>

          <div className={styles["exercise-counter"]}>
            {String(currentQuestion + 1).padStart(2, "0")}
            <span> / {String(questions.length).padStart(2, "0")}</span>
          </div>
        </header>

        <div className={styles["exercise-progress"]}>
          <div
            className={styles["exercise-progress-fill"]}
            style={{ width: `${progress}%` }}
          />
        </div>

        <main className={styles["exercise-card"]}>
          <span className={styles["section-eyebrow"]}>
            QUESTION {currentQuestion + 1}
          </span>

          <h2>
            {question.type === "multiple-choice"
              ? question.question
              : question.sentence}
          </h2>

          {question.type === "multiple-choice" ? (
            <div className={styles["exercise-options"]}>
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === option;
                const isCorrectOption = option === checkResult?.correctAnswer;

                const optionClass = [
                  styles["exercise-option"],
                  isSelected && styles["is-selected"],
                  isAnswered && isCorrectOption && styles["is-correct"],
                  isAnswered && isSelected && !isCorrect && styles["is-incorrect"],
                ].filter(Boolean).join(" ");

                return (
                  <button
                    key={option}
                    className={optionClass}
                    onClick={() => setSelectedAnswer(option)}
                    disabled={isAnswered || isCheckingAnswer}
                  >
                    <span className={styles["option-letter"]}>
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span>{option}</span>

                    {isAnswered && isCorrectOption && (
                      <span className={styles["option-status"]}>✓</span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className={styles["exercise-fill-answer"]}>
              <input
                type="text"
                className={styles["exercise-fill-input"]}
                placeholder="Type your answer..."
                value={selectedAnswer ?? ""}
                onChange={(event) => setSelectedAnswer(event.target.value)}
                disabled={isAnswered || isCheckingAnswer}
                autoComplete="off"
                spellCheck={false}
              />
            </div>
          )}

          {isAnswered && (
            <div
              className={`${styles["exercise-feedback"]} ${
                isCorrect ? styles["feedback-correct"] : styles["feedback-incorrect"]
              }`}
            >
              <h3>{isCorrect ? "Correct answer!" : "Not quite right"}</h3>

              <p>{checkResult?.explanation}</p>

              {!isCorrect && question.type === "fill-in-the-blanks" && (
                <p className={styles["exercise-correct-answer"]}>
                  Correct answer: <strong>{checkResult?.correctAnswer}</strong>
                </p>
              )}
            </div>
          )}

          {saveError && <p role="alert">{saveError}</p>}
          <div className={styles["exercise-actions"]}>
            {!isAnswered ? (
              <button
                className={styles["exercise-primary-button"]}
                onClick={handleCheckAnswer}
                disabled={!selectedAnswer?.trim() || isCheckingAnswer}
              >
                {isCheckingAnswer ? "Checking..." : "Check answer"}
                <span>→</span>
              </button>
            ) : (
              <button
                className={styles["exercise-primary-button"]}
                onClick={handleNextQuestion}
                disabled={isSavingResult}
              >
                {isSavingResult ? "Saving..." : currentQuestion === questions.length - 1
                  ? "See results"
                  : "Next question"}
                <span>→</span>
              </button>
            )}
          </div>
        </main>

        <div className={styles["exercise-footer"]}>
          <span>Take your time. Learning is about understanding.</span>
          <span>{lesson.title}</span>
        </div>
      </div>
    </div>
  );
};

const ExercisePage = () => {
  const { lessonId } = useParams();

  // A new lesson gets fresh exercise state without an effect-driven reset.
  return <ExercisePageContent key={lessonId ?? "missing"} />;
};

export default ExercisePage;
