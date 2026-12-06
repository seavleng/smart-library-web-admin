import type { UserRole } from "@/features/auth/types";

export interface UserFilterValues {
  search: string;
  role: UserRole | "";
  status: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface UpdateUserInput {
  name: string;
  email: string;
  role: UserRole;
  status: "active" | "inactive" | "suspended";
}