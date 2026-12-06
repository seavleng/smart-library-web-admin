
"use client";

import { useState } from "react";

import type { Category } from "@/types/category";
import type { CategoryFormValues } from "../types";

import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";

interface CategoryFormProps {
  initialData?: Category;
  onSubmit: (values: CategoryFormValues) => void;
  onCancel: () => void;
}

export function CategoryForm({
  initialData,
  onSubmit,
  onCancel,
}: CategoryFormProps) {
  const [formData, setFormData] = useState<CategoryFormValues>({
    name: initialData?.name ?? "",
    description: initialData?.description ?? "",
  });

  const [errors, setErrors] = useState<{
    name?: string;
    description?: string;
  }>({});

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors: typeof errors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Category name is required.";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({
      name: formData.name.trim(),
      description: formData.description.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        label="Category Name"
        placeholder="e.g. Computer Science"
        value={formData.name}
        error={errors.name}
        onChange={(event) => {
          setFormData((previous) => ({
            ...previous,
            name: event.target.value,
          }));

          setErrors((previous) => ({
            ...previous,
            name: undefined,
          }));
        }}
      />

      <Textarea
        label="Description"
        placeholder="Write a short description about this category..."
        rows={4}
        value={formData.description}
        error={errors.description}
        onChange={(event) => {
          setFormData((previous) => ({
            ...previous,
            description: event.target.value,
          }));

          setErrors((previous) => ({
            ...previous,
            description: undefined,
          }));
        }}
      />

      <div className="flex justify-end gap-3 border-t border-[#E8E5D9] pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button type="submit" variant="primary">
          {initialData ? "Save Changes" : "Create Category"}
        </Button>
      </div>
    </form>
  );
}
