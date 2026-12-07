"use client";

import { useState } from "react";
import { UserRound, Save } from "lucide-react";

export default function ProfileSettings() {
  const [name, setName] = useState("Admin User");
  const [email, setEmail] = useState("admin@smartlibrary.com");

  return (
    <section className="rounded-2xl border border-[#E8E5D9] bg-white p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#3D382F]">
          Profile Settings
        </h2>
        <p className="mt-1 text-sm text-[#817B6F]">
          Manage your administrator profile information.
        </p>
      </div>

      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#E9EDDF]">
        <UserRound size={36} className="text-[#7D8D5B]" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-[#3D382F]">
            Full Name
          </label>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="h-11 w-full rounded-lg border border-[#E8E5D9] px-3 text-sm outline-none focus:border-[#9FAE77]"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[#3D382F]">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-11 w-full rounded-lg border border-[#E8E5D9] px-3 text-sm outline-none focus:border-[#9FAE77]"
            placeholder="Enter your email"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => alert("Profile settings saved locally.")}
        className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-[#9FAE77] px-5 text-sm font-semibold text-white hover:bg-[#7D8D5B]"
      >
        <Save size={16} />
        Save Changes
      </button>
    </section>
  );
}
