import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ApiError } from "../../services/apiClient";
import styles from "../AuthPage.module.css";

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmedPassword, setConfirmedPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    if (name.trim().length < 2) {
      setMessage("Имя должно содержать минимум 2 символа.");
      return;
    }
    if (!isValidEmail(email)) {
      setMessage("Введи корректный адрес электронной почты.");
      return;
    }
    if (password.length < 8 || password.length > 128) {
      setMessage("Пароль должен содержать от 8 до 128 символов.");
      return;
    }
    if (password !== confirmedPassword) {
      setMessage("Пароли не совпадают.");
      return;
    }
    setIsSubmitting(true);
    try {
      await register({ name: name.trim(), email: email.trim(), password });
      navigate("/placement-test", { replace: true });
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Не удалось создать аккаунт. Попробуй ещё раз.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles["auth-page"]}>
      <div className={styles["auth-shell"]}>
        <section className={styles["auth-story"]}>
          <Link to="/register" className={styles["auth-brand"]}><span className={styles["auth-brand-mark"]}>e</span>englishly</Link>
          <div className={styles["auth-story-copy"]}>
            <span className={styles["auth-eyebrow"]}>START WITH WHAT YOU KNOW</span>
            <h1>A little progress adds up.</h1>
            <p>Определи свой уровень, выбери удобный темп и постепенно расширяй свои знания английского.</p>
            <span className={styles["auth-typing-line"]}>Your next chapter begins today.</span>
          </div>
          <div className={styles["auth-visual"]} aria-hidden="true"><div className={styles["auth-orb"]} /><div className={styles["auth-float-card"]}>Find your level</div><div className={styles["auth-float-card"]}>Learn something new ✦</div></div>
          <span className={styles["auth-story-footer"]}>ENGLISHLY · LEARN AT YOUR PACE</span>
        </section>
        <section className={styles["auth-card"]}>
          <h2 className={styles["auth-title"]}>Create your account</h2>
          <p className={styles["auth-subtitle"]}>Начни с короткого теста и получи свой учебный маршрут.</p>
          <form className={styles["auth-form"]} onSubmit={handleSubmit} noValidate>
            <label className={styles["auth-field"]}>Имя
              <input className={styles["auth-input"]} type="text" name="name" placeholder="Как к тебе обращаться?" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" minLength={2} maxLength={40} required />
            </label>
            <label className={styles["auth-field"]}>Email
              <input className={styles["auth-input"]} type="email" name="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" maxLength={254} required />
            </label>
            <label className={styles["auth-field"]}>Пароль
              <input className={styles["auth-input"]} type="password" name="password" placeholder="Минимум 8 символов" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" minLength={8} maxLength={128} required />
            </label>
            <label className={styles["auth-field"]}>Повтори пароль
              <input className={styles["auth-input"]} type="password" name="confirmPassword" placeholder="Повтори пароль" value={confirmedPassword} onChange={(event) => setConfirmedPassword(event.target.value)} autoComplete="new-password" minLength={8} maxLength={128} required />
            </label>
            <button className={styles["auth-button"]} type="submit" disabled={isSubmitting}>{isSubmitting ? "Создаём аккаунт..." : "Создать аккаунт"} <span aria-hidden="true">→</span></button>
            {message && <p className={styles["auth-message"]} role="alert">{message}</p>}
          </form>
          <div className={styles["auth-footer"]}><p>Уже есть аккаунт?</p><Link className={styles["auth-link"]} to="/login">Войти</Link></div>
        </section>
      </div>
    </div>
  );
};
export default RegisterPage;
