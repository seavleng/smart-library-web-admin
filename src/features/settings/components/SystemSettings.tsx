"use client";

import { useState } from "react";
import { Save } from "lucide-react";

export default function SystemSettings() {
  const [siteName, setSiteName] = useState("Smart Library");
  const [language, setLanguage] = useState<"en" | "km">("en");
  const [pageSize, setPageSize] = useState("10");

  return (
    <section className="rounded-2xl border border-[#E8E5D9] bg-white p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#3D382F]">
          System Settings
        </h2>
        <p className="mt-1 text-sm text-[#817B6F]">
          Configure general library and application preferences.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-[#3D382F]">
            Library Name
          </label>
          <input
            value={siteName}
            onChange={(event) => setSiteName(event.target.value)}
            className="h-11 w-full rounded-lg border border-[#E8E5D9] px-3 text-sm outline-none focus:border-[#9FAE77]"
            placeholder="Enter library name"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[#3D382F]">
            Default Language
          </label>
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value as "en" | "km")}
            className="h-11 w-full rounded-lg border border-[#E8E5D9] bg-white px-3 text-sm outline-none focus:border-[#9FAE77]"
          >
            <option value="en">English</option>
            <option value="km">Khmer</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[#3D382F]">
            Default Page Size
          </label>
          <select
            value={pageSize}
            onChange={(event) => setPageSize(event.target.value)}
            className="h-11 w-full rounded-lg border border-[#E8E5D9] bg-white px-3 text-sm outline-none focus:border-[#9FAE77]"
          >
            <option value="10">10 items</option>
            <option value="20">20 items</option>
            <option value="50">50 items</option>
          </select>
        </div>
      </div>

      <button
        type="button"
        onClick={() => alert("System settings saved locally.")}
        className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-[#9FAE77] px-5 text-sm font-semibold text-white hover:bg-[#7D8D5B]"
      >
        <Save size={16} />
        Save Changes
      </button>
    </section>
  );
}
