"use client";

import { useState } from "react";
import { Save } from "lucide-react";

export default function SystemSettings() {
  const [pageSize, setPageSize] = useState("10");

  return (
    <section className="rounded-2xl border border-[#E8E5D9] bg-white p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#3D382F]">
          System Settings
        </h2>
        <p className="mt-1 text-sm text-[#817B6F]">
          Configure general application preferences.
        </p>
      </div>

      <div className="max-w-md">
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
        <p className="mt-2 text-xs text-[#817B6F]">
          Choose how many items to display per page.
        </p>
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
