import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { ApiError } from "../../services/apiClient";
import styles from "../AuthPage.module.css";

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
    setIsSubmitting(true);

    try {
      await login({ email, password });
      navigate("/", { replace: true });
    } catch (error) {
      setMessage(
        error instanceof ApiError
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles["auth-page"]}>
      <div className={styles["auth-card"]}>
        <h1 className={styles["auth-title"]}>Log In to Your Account</h1>

        <form className={styles["auth-form"]} onSubmit={handleSubmit}>
          <input
            className={styles["auth-input"]}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            name="email"
            placeholder="Email"
            autoComplete="email"
            maxLength={254}
            required
          />

          <input
            className={styles["auth-input"]}
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            name="password"
            placeholder="Password"
            autoComplete="current-password"
            maxLength={128}
            required
          />

          <button
            className={styles["auth-button"]}
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Logging in..." : "Log In"}
          </button>

          {message && (
            <p className={styles["auth-message"]} role="alert">
              {message}
            </p>
          )}
        </form>

        <div className={styles["auth-footer"]}>
          <p>Don't have an account?</p>
          <Link className={styles["auth-link"]} to="/register">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
