import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ApiError } from "../../services/apiClient";
import styles from "../AuthPage.module.css";

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    if (!isValidEmail(email)) {
      setMessage("Введи корректный адрес электронной почты.");
      return;
    }
    if (!password) {
      setMessage("Введи пароль.");
      return;
    }
    setIsSubmitting(true);
    try {
      await login({ email: email.trim(), password });
      navigate("/", { replace: true });
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Не удалось войти. Попробуй ещё раз.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles["auth-page"]}>
      <div className={styles["auth-shell"]}>
        <section className={styles["auth-story"]}>
          <Link to="/login" className={styles["auth-brand"]}><span className={styles["auth-brand-mark"]}>e</span>englishly</Link>
          <div className={styles["auth-story-copy"]}>
            <span className={styles["auth-eyebrow"]}>A CLEARER WAY TO LEARN</span>
            <h1>Your English journey starts here.</h1>
            <p>Build a strong foundation, explore new topics and make progress one lesson at a time.</p>
            <span className={styles["auth-typing-line"]}>Small steps. Real progress.</span>
          </div>
          <div className={styles["auth-visual"]} aria-hidden="true"><div className={styles["auth-orb"]} /><div className={styles["auth-float-card"]}>A1 → C1 · Your path</div><div className={styles["auth-float-card"]}>One day at a time ✦</div></div>
          <span className={styles["auth-story-footer"]}>ENGLISHLY · LEARN AT YOUR PACE</span>
        </section>
        <section className={styles["auth-card"]}>
          <h2 className={styles["auth-title"]}>Welcome back</h2>
          <p className={styles["auth-subtitle"]}>Войди в аккаунт, чтобы продолжить обучение.</p>
          <form className={styles["auth-form"]} onSubmit={handleSubmit} noValidate>
            <label className={styles["auth-field"]}>Email
              <input className={styles["auth-input"]} value={email} onChange={(event) => setEmail(event.target.value)} type="email" name="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required />
            </label>
            <label className={styles["auth-field"]}>Пароль
              <input className={styles["auth-input"]} type="password" value={password} onChange={(event) => setPassword(event.target.value)} name="password" placeholder="Введи пароль" autoComplete="current-password" maxLength={128} required />
            </label>
            <button className={styles["auth-button"]} type="submit" disabled={isSubmitting}>{isSubmitting ? "Входим..." : "Войти в аккаунт"} <span aria-hidden="true">→</span></button>
            {message && <p className={styles["auth-message"]} role="alert">{message}</p>}
          </form>
          <div className={styles["auth-footer"]}><p>Ещё нет аккаунта?</p><Link className={styles["auth-link"]} to="/register">Создать аккаунт</Link></div>
        </section>
      </div>
    </div>
  );
};
export default LoginPage;
