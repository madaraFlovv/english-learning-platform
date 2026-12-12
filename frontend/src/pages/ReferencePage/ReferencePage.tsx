import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { topicReference } from "../../data/topicReference";
import { getLearningData } from "../../services/curriculumService";
import styles from "./ReferencePage.module.css";

const ReferencePage = () => {
  const { levels, topics } = getLearningData();
  const [query, setQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("all");

  const filteredTopics = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return topics.filter((topic) => {
      const levelMatches = selectedLevel === "all" || topic.levelId === selectedLevel;
      const reference = topicReference[topic.id];
      const textMatches = !normalizedQuery ||
        topic.title.toLocaleLowerCase().includes(normalizedQuery) ||
        topic.description.toLocaleLowerCase().includes(normalizedQuery) ||
        reference?.introduction.toLocaleLowerCase().includes(normalizedQuery);
      return levelMatches && textMatches;
    });
  }, [query, selectedLevel, topics]);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>ENGLISHLY · STUDY GUIDE</span>
        <h1>English reference</h1>
        <p>Справочник по грамматике и лексике английского языка. Выбери уровень и открой тему: объяснения — на русском, примеры — на английском.</p>
      </header>
      <section className={styles.controls} aria-label="Поиск и фильтры">
        <label className={styles.searchLabel}>
          <span>Найти тему</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Например, Present Perfect" />
        </label>
        <div className={styles.filters} aria-label="Уровень">
          <button type="button" className={selectedLevel === "all" ? styles.selected : ""} onClick={() => setSelectedLevel("all")}>Все</button>
          {levels.map((level) => <button type="button" key={level.id} className={selectedLevel === level.id ? styles.selected : ""} onClick={() => setSelectedLevel(level.id)}>{level.code}</button>)}
        </div>
      </section>
      <div className={styles.resultLine}><span>{filteredTopics.length} тем в справочнике</span><span>A1 — C1</span></div>
      <section className={styles.topicGrid}>
        {filteredTopics.map((topic) => {
          const level = levels.find((item) => item.id === topic.levelId);
          const reference = topicReference[topic.id];
          return (
            <Link to={\`/topic/\${topic.id}\`} className={styles.topicCard} key={topic.id}>
              <div className={styles.cardMeta}><span>{level?.code ?? "EN"}</span><span>{reference?.sections.length ?? 0} раздела</span></div>
              <h2>{topic.title}</h2>
              <p>{topic.description}</p>
              <span className={styles.cardLink}>Открыть объяснение <span aria-hidden="true">→</span></span>
            </Link>
          );
        })}
      </section>
      {filteredTopics.length === 0 && <div className={styles.empty}><h2>Ничего не найдено</h2><p>Попробуй изменить запрос или выбрать другой уровень.</p></div>}
    </div>
  );
};
export default ReferencePage;