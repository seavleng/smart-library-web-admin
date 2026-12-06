export type AuthorApplicationStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED";

export interface AuthorApplication {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  biography: string;
  reason: string;
  writingExperience: string;
  sampleWork?: string;
  status: AuthorApplicationStatus;
  adminNote?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthorApplicationFormValues {
  fullName: string;
  email: string;
  biography: string;
  reason: string;
  writingExperience: string;
  sampleWork?: string;
}