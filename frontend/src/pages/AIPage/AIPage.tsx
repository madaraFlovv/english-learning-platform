import styles from "./AIPage.module.css";

const AIPage = () => (
  <div className={styles.page}>
    <header className={styles.header}>
      <span className={styles.eyebrow}>ENGLISHLY · FUTURE DEVELOPMENT</span>
      <div className={styles.mark} aria-hidden="true">✧</div>
      <h1>AI learning assistant</h1>
      <p className={styles.lead}>A more personal way to practise English is on our roadmap.</p>
      <span className={styles.status}>ПЛАНИРУЕМАЯ ВОЗМОЖНОСТЬ</span>
    </header>
    <section className={styles.preview}>
      <div className={styles.previewTop}>
        <span className={styles.previewDot} />
        <span>ENGLISHLY AI</span>
        <span className={styles.previewTag}>CONCEPT</span>
      </div>
      <div className={styles.message}>
        <span className={styles.avatar}>e</span>
        <div><strong>Your learning companion</strong><p>Imagine practising a conversation, getting a grammar explanation, or receiving hints tailored to your current level.</p></div>
      </div>
      <div className={styles.prompt}>What would you like to practise today? <span>↗</span></div>
      <p className={styles.disclaimer}>Это концепция будущего раздела. AI-функции пока не подключены.</p>
    </section>
    <section className={styles.features}>
      <article><span>01</span><h2>Conversation practice</h2><p>Тренировка диалогов на темы, подходящие твоему уровню.</p></article>
      <article><span>02</span><h2>Grammar explanations</h2><p>Дополнительные объяснения и примеры, когда правило непонятно.</p></article>
      <article><span>03</span><h2>Personal study hints</h2><p>Подсказки, которые помогают двигаться по учебному маршруту.</p></article>
    </section>
  </div>
);
export default AIPage;
