import type {
  AuthorApplication,
  AuthorApplicationFormValues,
} from "../author-application.types";

export const authorApplicationService = {
  async submit(
    data: AuthorApplicationFormValues,
  ): Promise<AuthorApplication> {
    void data;
    // TODO: Connect to submit author application API
    throw new Error("Author application API is not connected yet.");
  },

  async getAll(): Promise<AuthorApplication[]> {
    // TODO: Connect to get all author applications API
    throw new Error("Author application API is not connected yet.");
  },

  async getById(id: string): Promise<AuthorApplication> {
    void id;
    // TODO: Connect to get author application details API
    throw new Error("Author application API is not connected yet.");
  },

  async approve(id: string, adminNote?: string): Promise<void> {
    void id;
    void adminNote;
    // TODO: Connect to approve author application API
    throw new Error("Approve application API is not connected yet.");
  },

  async reject(id: string, adminNote: string): Promise<void> {
    void id;
    void adminNote;
    // TODO: Connect to reject author application API
    throw new Error("Reject application API is not connected yet.");
  },
};