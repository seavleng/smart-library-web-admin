import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import {
  ProfileSettings,
  SystemSettings,
  SecuritySettings,
} from "@/features/settings";

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <PageHeader
          title="Settings"
          description="Manage your library system and administrator account preferences."
        />

        <ProfileSettings />
        <SystemSettings />
        <SecuritySettings />
      </div>
    </DashboardLayout>
  );
}

