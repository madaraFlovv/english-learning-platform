import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { ApiError } from "../../services/apiClient";
import styles from "../AuthPage.module.css";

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

    if (password !== confirmedPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      await register({ name, email, password });
      navigate("/placement-test", { replace: true });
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
        <h1 className={styles["auth-title"]}>Create An Account</h1>

        <form className={styles["auth-form"]} onSubmit={handleSubmit}>
          <input
            className={styles["auth-input"]}
            type="text"
            name="name"
            placeholder="Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            minLength={2}
            maxLength={40}
            required
          />

          <input
            className={styles["auth-input"]}
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            maxLength={254}
            required
          />

          <input
            className={styles["auth-input"]}
            type="password"
            name="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            autoComplete="new-password"
            minLength={8}
            maxLength={128}
            required
          />

          <input
            className={styles["auth-input"]}
            type="password"
            value={confirmedPassword}
            onChange={(event) => setConfirmedPassword(event.target.value)}
            name="confirmPassword"
            placeholder="Confirm password"
            autoComplete="new-password"
            minLength={8}
            maxLength={128}
            required
          />

          <button
            className={styles["auth-button"]}
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating account..." : "Create"}
          </button>

          {message && (
            <p className={styles["auth-message"]} role="alert">
              {message}
            </p>
          )}
        </form>

        <div className={styles["auth-footer"]}>
          <p>Already have an account?</p>
          <Link className={styles["auth-link"]} to="/login">
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
