import { apiRequest } from "./apiClient";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

export type AuthCredentials = {
  email: string;
  password: string;
};

export type RegisterCredentials = AuthCredentials & {
  name: string;
};

type AuthResponse = {
  user: AuthUser;
};

export const register = (credentials: RegisterCredentials) =>
  apiRequest<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

export const login = (credentials: AuthCredentials) =>
  apiRequest<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

export const getCurrentUser = () =>
  apiRequest<AuthResponse>("/auth/me");

export const logout = () =>
  apiRequest<{ status: "ok" }>("/auth/logout", {
    method: "POST",
    // Fastify expects JSON for this POST route, even though its payload is empty.
    body: JSON.stringify({}),
  });
