import type { USER_ROLES } from "@/constants/roles";

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}