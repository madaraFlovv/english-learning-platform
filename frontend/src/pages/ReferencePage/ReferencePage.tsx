import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { topicReference } from "../../data/topicReference";
import { getLearningData } from "../../services/curriculumService";
import styles from "./ReferencePage.module.css";

type ReferenceGroup = {
  id: string;
  title: string;
  description: string;
  matches: RegExp;
};

const referenceGroups: ReferenceGroup[] = [
  { id: "grammar", title: "Грамматика", description: "Времена, конструкции и правила построения предложений.", matches: /present|past|future|perfect|continuous|condition|modal|reported|question|negative|comparison|noun|quantifier|adjective|passive|gerund|infinitive|article|preposition|pronoun|verb|tense|sentence/i },
  { id: "vocabulary", title: "Словарный запас", description: "Слова и выражения для повседневных ситуаций и общения.", matches: /vocabulary|word|family|food|drink|daily|travel|work|education|hobby|health|shopping|house|city|nature|technology/i },
  { id: "communication", title: "Общение и основы", description: "Знакомство, вопросы, полезные фразы и практика общения.", matches: /getting-started|introduc|greeting|communication|speaking|writing|listening|reading|conversation|basic/i },
];

const getGroupId = (topicId: string, title: string) => {
  const searchable = `${topicId} ${title}`;
  return referenceGroups.find((group) => group.matches.test(searchable))?.id ?? "communication";
};

const ReferencePage = () => {
  const { levels, topics } = getLearningData();
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase();

  const filteredTopics = useMemo(() => topics.filter((topic) => {
    const reference = topicReference[topic.id];
    const searchable = [
      topic.title,
      topic.description,
      reference?.introduction ?? "",
      ...(reference?.sections.map((section) => section.title + " " + section.explanation) ?? []),
    ].join(" ").toLocaleLowerCase();
    return !normalizedQuery || searchable.includes(normalizedQuery);
  }), [normalizedQuery, topics]);

  const groupedTopics = referenceGroups.map((group) => ({
    ...group,
    topics: filteredTopics.filter((topic) => getGroupId(topic.id, topic.title) === group.id),
  })).filter((group) => group.topics.length > 0);

  const getLevelCode = (levelId: string) => levels.find((level) => level.id === levelId)?.code ?? "EN";

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>ENGLISHLY · STUDY GUIDE</span>
        <h1>Справочник английского</h1>
        <p>Разбирай правила по темам, а не по уровням. Короткие объяснения на русском, примеры на английском и полезные заметки помогут быстро найти нужное.</p>
      </header>
      <section className={styles.controls} aria-label="Поиск по справочнику">
        <label className={styles.searchLabel}>
          <span>Поиск по темам и объяснениям</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Например, Present Perfect или вопросы" />
        </label>
        <span className={styles.resultCount}>{filteredTopics.length} из {topics.length} тем</span>
      </section>
      {groupedTopics.length > 0 ? groupedTopics.map((group) => (
        <section className={styles.group} key={group.id}>
          <header className={styles.groupHeader}>
            <div><span className={styles.groupEyebrow}>РАЗДЕЛ СПРАВОЧНИКА</span><h2>{group.title}</h2><p>{group.description}</p></div>
            <span className={styles.groupCount}>{group.topics.length} тем</span>
          </header>
          <div className={styles.topicGrid}>
            {group.topics.map((topic) => {
              const reference = topicReference[topic.id];
              return (
                <Link to={"/topic/" + topic.id} state={{ fromReference: true }} className={styles.topicCard} key={topic.id}>
                  <div className={styles.cardMeta}><span>{getLevelCode(topic.levelId)}</span><span>{reference?.sections.length ?? 0} блоков</span></div>
                  <h3>{topic.title}</h3>
                  <p>{topic.description}</p>
                  <span className={styles.cardLink}>Читать объяснение <span aria-hidden="true">→</span></span>
                </Link>
              );
            })}
          </div>
        </section>
      )) : (
        <div className={styles.empty}><h2>Ничего не найдено</h2><p>Попробуй изменить поисковый запрос.</p></div>
      )}
    </div>
  );
};
export default ReferencePage;
