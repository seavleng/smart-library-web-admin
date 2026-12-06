export interface ProfileSettings {
  name: string;
  email: string;
  avatar?: string;
}

export interface SystemSettings {
  siteName: string;
  defaultLanguage: "en" | "km";
  defaultPageSize: number;
}

export interface SecuritySettings {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}