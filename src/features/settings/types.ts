export interface ProfileSettingsData {
  name: string;
  email: string;
  avatar?: string;
}

export interface SystemSettingsData {
  siteName: string;
  defaultLanguage: "en" | "km";
  defaultPageSize: number;
}

export interface SecuritySettingsData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}
