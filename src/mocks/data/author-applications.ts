import type { AuthorApplication } from "@/features/authors/author-application.types";

export const mockAuthorApplications: AuthorApplication[] = [
  {
    id: "APP-001",
    userId: "USR-003",
    fullName: "Srey Leak",
    email: "leak@example.com",
    biography:
      "A passionate reader who enjoys writing about literature, education, and personal development.",
    reason:
      "I want to share my knowledge and writing with the Smart Library community.",
    writingExperience:
      "I have written educational articles and book reviews for personal blogs.",
    sampleWork: "https://example.com/sample-work-1",
    status: "PENDING",
    createdAt: "2026-12-01T09:00:00Z",
    updatedAt: "2026-12-01T09:00:00Z",
  },
  {
    id: "APP-002",
    userId: "USR-006",
    fullName: "Meng Lina",
    email: "lina@example.com",
    biography:
      "Interested in technology, programming, and sharing practical learning resources.",
    reason:
      "I would like to contribute computer science tutorials and educational books.",
    writingExperience:
      "I have experience creating programming tutorials and technical notes.",
    sampleWork: "https://example.com/sample-work-2",
    status: "PENDING",
    createdAt: "2026-12-03T10:30:00Z",
    updatedAt: "2026-12-03T10:30:00Z",
  },
  {
    id: "APP-003",
    userId: "USR-008",
    fullName: "Nita Sok",
    email: "nita@example.com",
    biography:
      "A creative writer interested in history, culture, and storytelling.",
    reason:
      "I want to publish stories and educational content for readers.",
    writingExperience:
      "I have written short stories and cultural articles.",
    sampleWork: "",
    status: "REJECTED",
    adminNote: "Please provide more writing samples for review.",
    reviewedBy: "USR-001",
    reviewedAt: "2026-12-04T08:00:00Z",
    createdAt: "2026-11-28T08:00:00Z",
    updatedAt: "2026-12-04T08:00:00Z",
  },
];