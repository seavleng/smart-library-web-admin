export type NotificationType =
  | "GENERAL"
  | "BOOK_UPDATE"
  | "AUTHOR_UPDATE"
  | "SYSTEM";

export type NotificationStatus = "DRAFT" | "PUBLISHED";

export type NotificationTarget = "ALL" | "READER" | "AUTHOR";

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  target: NotificationTarget;
  status: NotificationStatus;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationFormValues {
  title: string;
  message: string;
  type: NotificationType;
  target: NotificationTarget;
  status: NotificationStatus;
}

export interface NotificationFilterValues {
  search: string;
  type: NotificationType | "";
  target: NotificationTarget | "";
  status: NotificationStatus | "";
}