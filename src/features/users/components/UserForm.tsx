
"use client";

import { useState } from "react";
import { Save, X } from "lucide-react";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import type { User } from "@/types";

interface UserFormProps {
  user?: User;
  onSubmit: (values: UserFormValues) => void;
  onCancel: () => void;
  loading?: boolean;
}

export interface UserFormValues {
  name: string;
  email: string;
  role: "ADMIN" | "AUTHOR" | "READER";
  status: "active" | "inactive" | "suspended";
}

export function UserForm({
  user,
  onSubmit,
  onCancel,
  loading = false,
}: UserFormProps) {
  const [values, setValues] = useState<UserFormValues>({
    name: user?.name ?? "",
    email: user?.email ?? "",
    role: user?.role ?? "READER",
    status: user?.status ?? "active",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof UserFormValues, string>>
  >({});

  const updateField = <K extends keyof UserFormValues>(
    field: K,
    value: UserFormValues[K],
  ) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: typeof errors = {};

    if (!values.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!values.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    onSubmit({
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Full Name"
          placeholder="Enter user's full name"
          value={values.name}
          onChange={(event) =>
            updateField("name", event.target.value)
          }
          error={errors.name}
          required
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="Enter email address"
          value={values.email}
          onChange={(event) =>
            updateField("email", event.target.value)
          }
          error={errors.email}
          required
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="User Role"
          value={values.role}
          onChange={(event) =>
            updateField(
              "role",
              event.target.value as UserFormValues["role"],
            )
          }
          options={[
            { label: "Admin", value: "ADMIN" },
            { label: "Author", value: "AUTHOR" },
            { label: "Reader", value: "READER" },
          ]}
        />

        <Select
          label="Account Status"
          value={values.status}
          onChange={(event) =>
            updateField(
              "status",
              event.target.value as UserFormValues["status"],
            )
          }
          options={[
            { label: "Active", value: "active" },
            { label: "Inactive", value: "inactive" },
            { label: "Suspended", value: "suspended" },
          ]}
        />
      </div>

      <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#E8E5D9] pt-5 sm:flex-row">
        <Button
          type="button"
          variant="outline"
          leftIcon={<X size={16} />}
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          loading={loading}
          leftIcon={<Save size={16} />}
        >
          {user ? "Save Changes" : "Create User"}
        </Button>
      </div>
    </form>
  );
}
