export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  status: "sent" | "scheduled" | "draft";
  createdAt: string;
  updatedAt: string;
}

export interface NotificationFormValues {
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
}

export interface NotificationFilterValues {
  search: string;
  type: string;
  status: string;
}