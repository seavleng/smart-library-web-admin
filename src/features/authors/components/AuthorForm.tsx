
"use client";

import { useState } from "react";
import { Save, X } from "lucide-react";

import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import type { Author } from "@/types";
import type { AuthorFormValues } from "@/features/authors/types";
interface AuthorFormProps {
  author?: Author;
  onSubmit: (values: AuthorFormValues) => void;
  onCancel: () => void;
  loading?: boolean;
}


export function AuthorForm({
  author,
  onSubmit,
  onCancel,
  loading = false,
}: AuthorFormProps) {
  const [values, setValues] = useState<AuthorFormValues>({
    name: author?.name ?? "",
    email: author?.email ?? "",
    biography: author?.biography ?? "",
    profileImage: author?.profileImage ?? "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof AuthorFormValues, string>>
  >({});

  const updateField = <K extends keyof AuthorFormValues>(
    field: K,
    value: AuthorFormValues[K],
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
      newErrors.name = "Author name is required.";
    }

    if (!values.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!values.biography.trim()) {
      newErrors.biography = "Biography is required.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      biography: values.biography.trim(),
      profileImage: values.profileImage.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        label="Full Name"
        placeholder="Enter author's full name"
        value={values.name}
        onChange={(event) => updateField("name", event.target.value)}
        error={errors.name}
        required
      />

      <Input
        label="Email Address"
        type="email"
        placeholder="Enter email address"
        value={values.email}
        onChange={(event) => updateField("email", event.target.value)}
        error={errors.email}
        required
      />

      <Textarea
        label="Biography"
        placeholder="Write about the author's background and experience..."
        value={values.biography}
        onChange={(event) =>
          updateField("biography", event.target.value)
        }
        error={errors.biography}
        rows={5}
        required
      />

      <Input
        label="Profile Image URL"
        placeholder="https://example.com/profile.jpg"
        value={values.profileImage}
        onChange={(event) =>
          updateField("profileImage", event.target.value)
        }
      />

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
          Save Changes
        </Button>
      </div>
    </form>
  );
}
