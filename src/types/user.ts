import type { UserRole } from "@/features/auth/types";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: "active" | "inactive" | "suspended";
  createdAt: string;
  updatedAt: string;
}