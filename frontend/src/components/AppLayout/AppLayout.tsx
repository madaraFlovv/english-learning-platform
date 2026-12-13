import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import styles from "./AppLayout.module.css";

type Theme = "light" | "dark";
const getInitialTheme = (): Theme => {
  try { return localStorage.getItem("englishly-theme") === "dark" ? "dark" : "light"; }
  catch { return "light"; }
};

const AppLayout = () => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const location = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    try { localStorage.setItem("englishly-theme", theme); } catch { /* session-only theme */ }
  }, [theme]);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? [styles.navLink, styles.navActive].join(" ") : styles.navLink;

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <NavLink to="/" className={styles.brand} aria-label="Englishly home">
          <span className={styles.brandMark}>e</span><span>english<span className={styles.brandAccent}>ly</span></span>
        </NavLink>
        <nav className={styles.navigation} aria-label="Основная навигация">
          <NavLink to="/" end className={navClass}>Маршрут</NavLink>
          <NavLink to="/reference" className={navClass}>Справочник</NavLink>
          <NavLink to="/ai" className={navClass}>AI-репетитор <span className={styles.soon}>скоро</span></NavLink>
          <NavLink to="/account" className={navClass}>Профиль</NavLink>
        </nav>
        <button type="button" className={styles.themeButton} onClick={() => setTheme(v => v === "light" ? "dark" : "light")} aria-pressed={theme === "dark"}>
          <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span><span>{theme === "light" ? "Тёмная тема" : "Светлая тема"}</span>
          <span className={theme === "dark" ? [styles.switch, styles.switchOn].join(" ") : styles.switch}><i /></span>
        </button>
      </header>
      <main className={styles.main}>
        <div key={location.pathname} className={styles.page}><Outlet /></div>
      </main>
      <footer className={styles.footer}><span>englishly</span><span>Учись в своём темпе · Каждый день понемногу</span></footer>
    </div>
  );
};
export default AppLayout;
