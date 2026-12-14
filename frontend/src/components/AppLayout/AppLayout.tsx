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
    root.classList.add("theme-transition");
    root.dataset.theme = theme;
    try { localStorage.setItem("englishly-theme", theme); }
    catch { /* Theme remains active for this session. */ }

    const transitionId = window.setTimeout(() => root.classList.remove("theme-transition"), 260);
    return () => window.clearTimeout(transitionId);
  }, [theme]);

  const toggleTheme = () => setTheme((current) => current === "light" ? "dark" : "light");
  const navClass = (isActive: boolean) => isActive ? [styles.navigationLink, styles.active].join(" ") : styles.navigationLink;

  return (
    <div className={styles.appShell}>
      <aside className={styles.sidebar}>
        <NavLink to="/" className={styles.brand} aria-label="Englishly home">
          <span className={styles.brandMark} aria-hidden="true">e</span>
          <span className={styles.brandName}>english<span>ly</span></span>
        </NavLink>
        <div className={styles.sidebarLabel}>ОБУЧЕНИЕ</div>
        <nav className={styles.navigation} aria-label="Основная навигация">
          <NavLink to="/" end className={({ isActive }) => navClass(isActive)}>
            <span className={styles.navigationIcon} aria-hidden="true">⌂</span><span>Маршрут</span>
          </NavLink>
          <NavLink to="/reference" className={({ isActive }) => navClass(isActive)}>
            <span className={styles.navigationIcon} aria-hidden="true">▤</span><span>Справочник</span>
          </NavLink>
          <NavLink to="/ai" className={({ isActive }) => navClass(isActive)}>
            <span className={styles.navigationIcon} aria-hidden="true">✦</span><span>AI-репетитор</span><span className={styles.comingSoon}>скоро</span>
          </NavLink>
          <NavLink to="/account" className={({ isActive }) => navClass(isActive)}>
            <span className={styles.navigationIcon} aria-hidden="true">◎</span><span>Профиль</span>
          </NavLink>
        </nav>
        <div className={styles.sidebarBottom}>
          <div className={styles.sidebarTip}><span className={styles.tipIcon} aria-hidden="true">✦</span><p>Small steps every day lead to big progress.</p></div>
          <span className={styles.sidebarVersion}>ENGLISHLY · LEARN AT YOUR PACE</span>
        </div>
      </aside>
      <div className={styles.mainColumn}>
        <header className={styles.topbar}>
          <div className={styles.breadcrumb}><span className={styles.breadcrumbDot} />Твоя учебная среда</div>
          <button type="button" className={styles.themeButton} onClick={toggleTheme} aria-label={theme === "light" ? "Включить тёмную тему" : "Включить светлую тему"} aria-pressed={theme === "dark"}>
            <span className={styles.themeIcon} aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
            <span className={styles.themeLabel}>{theme === "light" ? "Тёмная тема" : "Светлая тема"}</span>
            <span className={theme === "dark" ? [styles.themeTrack, styles.themeTrackDark].join(" ") : styles.themeTrack}><span /></span>
          </button>
        </header>
        <main className={styles.mainContent}><div key={location.pathname} className={styles.pageTransition}><Outlet /></div></main>
      </div>
    </div>
  );
};
export default AppLayout;
