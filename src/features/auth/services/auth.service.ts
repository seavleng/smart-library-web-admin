import type { LoginCredentials, AuthUser } from "../types";

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthUser> {
    // TODO: Connect to login API when backend is ready
    throw new Error("Login API is not connected yet.");
  },

  async logout(): Promise<void> {
    // TODO: Connect to logout API when backend is ready
    throw new Error("Logout API is not connected yet.");
  },

  async getCurrentUser(): Promise<AuthUser> {
    // TODO: Connect to current user API when backend is ready
    throw new Error("Current user API is not connected yet.");
  },
};