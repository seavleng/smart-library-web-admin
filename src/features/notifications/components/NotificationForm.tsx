"use client";

import { useState } from "react";
import type {
  Notification,
  NotificationFormValues,
} from "../types";

interface NotificationFormProps {
  notification?: Notification | null;
  onSubmit: (values: NotificationFormValues) => void;
  onCancel: () => void;
}

const initialValues: NotificationFormValues = {
  title: "",
  message: "",
  type: "GENERAL",
  target: "ALL",
  status: "DRAFT",
};

export function NotificationForm({
  notification,
  onSubmit,
  onCancel,
}: NotificationFormProps) {
  const [values, setValues] = useState<NotificationFormValues>(
    notification
      ? {
          title: notification.title,
          message: notification.message,
          type: notification.type,
          target: notification.target,
          status: notification.status,
        }
      : initialValues
  );

  const updateField = (
    field: keyof NotificationFormValues,
    value: string
  ) => {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-[#5B4632]">
          Notification Title *
        </label>
        <input
          required
          maxLength={120}
          value={values.title}
          onChange={(e) => updateField("title", e.target.value)}
          placeholder="Enter notification title"
          className="h-11 w-full rounded-lg border border-[#E8E5D9] px-3 text-sm text-[#3D382F] outline-none focus:border-[#9FAE77]"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-[#5B4632]">
          Message *
        </label>
        <textarea
          required
          maxLength={1000}
          rows={5}
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Write your notification message..."
          className="w-full resize-y rounded-lg border border-[#E8E5D9] p-3 text-sm text-[#3D382F] outline-none focus:border-[#9FAE77]"
        />
        <p className="mt-1 text-right text-xs text-[#A6A092]">
          {values.message.length}/1000 characters
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-[#5B4632]">
            Notification Type
          </label>
          <select
            value={values.type}
            onChange={(e) => updateField("type", e.target.value)}
            className="h-11 w-full rounded-lg border border-[#E8E5D9] bg-white px-3 text-sm text-[#5B4632] outline-none focus:border-[#9FAE77]"
          >
            <option value="GENERAL">General</option>
            <option value="BOOK_UPDATE">Book Update</option>
            <option value="AUTHOR_UPDATE">Author Update</option>
            <option value="SYSTEM">System</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[#5B4632]">
            Target Audience
          </label>
          <select
            value={values.target}
            onChange={(e) => updateField("target", e.target.value)}
            className="h-11 w-full rounded-lg border border-[#E8E5D9] bg-white px-3 text-sm text-[#5B4632] outline-none focus:border-[#9FAE77]"
          >
            <option value="ALL">All Users</option>
            <option value="READER">Readers</option>
            <option value="AUTHOR">Authors</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-[#5B4632]">
          Status
        </label>
        <select
          value={values.status}
          onChange={(e) => updateField("status", e.target.value)}
          className="h-11 w-full rounded-lg border border-[#E8E5D9] bg-white px-3 text-sm text-[#5B4632] outline-none focus:border-[#9FAE77]"
        >
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
        </select>
      </div>

      <div className="flex justify-end gap-3 border-t border-[#E8E5D9] pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="h-11 rounded-lg border border-[#E8E5D9] px-5 text-sm font-medium text-[#5B4632] hover:bg-[#F8F7F1]"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="h-11 rounded-lg bg-[#9FAE77] px-5 text-sm font-medium text-white hover:bg-[#7D8D5B]"
        >
          {notification ? "Save Changes" : "Create Notification"}
        </button>
      </div>
    </form>
  );
}