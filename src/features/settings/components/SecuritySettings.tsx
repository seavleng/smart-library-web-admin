"use client";

import { useState } from "react";
import { Eye, EyeOff, Save } from "lucide-react";

export default function SecuritySettings() {
  const [showPasswords, setShowPasswords] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSave = () => {
    setMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setMessage("Please complete all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      setMessage("New password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("New password and confirmation do not match.");
      return;
    }

    setMessage("Password validation successful. Backend integration is required to update your password.");
  };

  return (
    <section className="rounded-2xl border border-[#E8E5D9] bg-white p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#3D382F]">
          Security Settings
        </h2>
        <p className="mt-1 text-sm text-[#817B6F]">
          Update your administrator account password.
        </p>
      </div>

      <div className="mb-5 flex items-center justify-between">
        <span className="text-sm font-medium text-[#3D382F]">
          Password visibility
        </span>
        <button
          type="button"
          onClick={() => setShowPasswords(!showPasswords)}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#7D8D5B]"
        >
          {showPasswords ? <EyeOff size={16} /> : <Eye size={16} />}
          {showPasswords ? "Hide passwords" : "Show passwords"}
        </button>
      </div>

      <div className="grid max-w-2xl gap-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-[#3D382F]">
            Current Password
          </label>
          <input
            type={showPasswords ? "text" : "password"}
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            className="h-11 w-full rounded-lg border border-[#E8E5D9] px-3 text-sm outline-none focus:border-[#9FAE77]"
            placeholder="Enter current password"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[#3D382F]">
            New Password
          </label>
          <input
            type={showPasswords ? "text" : "password"}
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            className="h-11 w-full rounded-lg border border-[#E8E5D9] px-3 text-sm outline-none focus:border-[#9FAE77]"
            placeholder="Enter new password"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[#3D382F]">
            Confirm New Password
          </label>
          <input
            type={showPasswords ? "text" : "password"}
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            className="h-11 w-full rounded-lg border border-[#E8E5D9] px-3 text-sm outline-none focus:border-[#9FAE77]"
            placeholder="Confirm new password"
          />
        </div>
      </div>

      {message && (
        <p className="mt-4 text-sm text-[#817B6F]" role="status">
          {message}
        </p>
      )}

      <button
        type="button"
        onClick={handleSave}
        className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-[#9FAE77] px-5 text-sm font-semibold text-white hover:bg-[#7D8D5B]"
      >
        <Save size={16} />
        Save Changes
      </button>
    </section>
  );
}
