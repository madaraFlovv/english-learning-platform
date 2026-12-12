import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "./RouteGuards.module.css";

const AuthLoading = () => (
  <main className={styles.screen} aria-busy="true" aria-live="polite">
    <section className={styles.card}>
      <span className={styles.brandMark} aria-hidden="true">e</span>
      <span className={styles.eyebrow}>ENGLISHLY</span>
      <div className={styles.spinner} aria-hidden="true" />
      <h1>Подготавливаем твоё обучение</h1>
      <p>Проверяем сессию и загружаем личное пространство.</p>
    </section>
  </main>
);

const AuthError = () => {
  const { retryAuth } = useAuth();

  return (
    <main className={styles.screen}>
      <section className={styles.card} role="alert">
        <span className={styles.brandMark} aria-hidden="true">e</span>
        <span className={styles.eyebrow}>ENGLISHLY</span>
        <h1>Не удалось проверить сессию</h1>
        <p>Сервер пока не отвечает. Проверь соединение и попробуй ещё раз.</p>
        <button className={styles.retryButton} type="button" onClick={() => void retryAuth()}>
          Повторить проверку
        </button>
      </section>
    </main>
  );
};

export const ProtectedRoute = () => {
  const { status } = useAuth();

  if (status === "loading") return <AuthLoading />;
  if (status === "error") return <AuthError />;
  if (status === "unauthenticated") return <Navigate to="/login" replace />;

  return <Outlet />;
};

export const PublicOnlyRoute = () => {
  const { status } = useAuth();

  if (status === "loading") return <AuthLoading />;
  if (status === "authenticated") return <Navigate to="/" replace />;

  return <Outlet />;
};
