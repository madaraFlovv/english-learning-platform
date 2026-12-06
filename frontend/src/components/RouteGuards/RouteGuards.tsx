import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const AuthLoading = () => (
  <main aria-busy="true">
    <p>Checking your session...</p>
  </main>
);

const AuthError = () => {
  const { retryAuth } = useAuth();

  return (
    <main>
      <h1>Unable to verify your session</h1>
      <p>The server may be temporarily unavailable. Please try again.</p>
      <button type="button" onClick={() => void retryAuth()}>
        Try again
      </button>
    </main>
  );
};

export const ProtectedRoute = () => {
  const { status } = useAuth();

  if (status === "loading") return <AuthLoading />;
  if (status === "error") return <AuthError />;
  if (status === "unauthenticated") {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export const PublicOnlyRoute = () => {
  const { status } = useAuth();

  if (status === "loading") return <AuthLoading />;
  if (status === "authenticated") {
    return <Navigate to="/" replace />;
  }

  // Keep login and registration accessible if the session check fails.
  return <Outlet />;
};
