import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { ApiError } from "../services/apiClient";
import {
  getCurrentUser,
  login as loginRequest,
  logout as logoutRequest,
  register as registerRequest,
  type AuthCredentials,
  type AuthUser,
  type RegisterCredentials,
} from "../services/authService";

type AuthStatus =
  | "loading"
  | "authenticated"
  | "unauthenticated"
  | "error";

type AuthContextValue = {
  user: AuthUser | null;
  status: AuthStatus;
  login: (credentials: AuthCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => Promise<void>;
  retryAuth: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  useEffect(() => {
    let isActive = true;

    getCurrentUser()
      .then((response) => {
        if (!isActive) return;

        setUser(response.user);
        setStatus("authenticated");
      })
      .catch((error: unknown) => {
        if (!isActive) return;

        setUser(null);
        setStatus(
          error instanceof ApiError && error.status === 401
            ? "unauthenticated"
            : "error",
        );
      });

    return () => {
      isActive = false;
    };
  }, []);

  const retryAuth = useCallback(async () => {
    setStatus("loading");

    try {
      const response = await getCurrentUser();

      setUser(response.user);
      setStatus("authenticated");
    } catch (error: unknown) {
      setUser(null);
      setStatus(
        error instanceof ApiError && error.status === 401
          ? "unauthenticated"
          : "error",
      );
    }
  }, []);

  const login = async (credentials: AuthCredentials) => {
    const response = await loginRequest(credentials);

    setUser(response.user);
    setStatus("authenticated");
  };

  const register = async (credentials: RegisterCredentials) => {
    const response = await registerRequest(credentials);

    setUser(response.user);
    setStatus("authenticated");
  };

  const logout = async () => {
    await logoutRequest();

    setUser(null);
    setStatus("unauthenticated");
  };

  return (
    <AuthContext.Provider
      value={{ user, status, login, register, logout, retryAuth }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// This custom hook is intentionally exported alongside its provider.
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
