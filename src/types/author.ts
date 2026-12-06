export interface Author {
  id: string;
  userId: string;
  name: string;
  email: string;
  biography: string;
  profileImage: string;
  totalBooks: number;
  status: "active" | "inactive";
  joinedAt: string;
  createdAt: string;
  updatedAt: string;
}
