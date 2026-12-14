import { useCallback, useEffect, useState, type ReactNode } from "react";
import { RouterProvider } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProgressProvider } from "./context/ProgressContext";
import { router } from "./app/router";
import { initializeCurriculum } from "./services/curriculumService";

const CurriculumLoader = ({ children }: { children: ReactNode }) => {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const load = useCallback(() => {
    void initializeCurriculum()
      .then(() => setStatus("ready"))
      .catch(() => setStatus("error"));
  }, []);

  const retry = useCallback(() => {
    setStatus("loading");
    load();
  }, [load]);

  useEffect(() => {
    load();
  }, [load]);

  if (status === "loading") {
    return (
      <main role="status" style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24 }}>
        <p>Загружаем учебную программу Englishly…</p>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}>
        <div>
          <h1>Не удалось загрузить учебную программу</h1>
          <p>Проверь, что backend запущен и база данных доступна. Затем попробуй ещё раз.</p>
          <button type="button" onClick={retry}>Повторить загрузку</button>
        </div>
      </main>
    );
  }

  return children;
};

const App = () => (
  <AuthProvider>
    <CurriculumLoader>
      <ProgressProvider>
        <RouterProvider router={router} />
      </ProgressProvider>
    </CurriculumLoader>
  </AuthProvider>
);

export default App;
