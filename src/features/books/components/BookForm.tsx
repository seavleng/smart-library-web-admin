
"use client";

import { useState } from "react";

import type { Author } from "@/types/author";
import type { Category } from "@/types/category";
import type { Book } from "@/types/book";
import type { BookFormValues } from "../types";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";

interface BookFormProps {
  authors: Author[];
  categories: Category[];
  initialData?: Book;
  onSubmit: (values: BookFormValues) => void;
  onCancel: () => void;
}

export function BookForm({
  authors,
  categories,
  initialData,
  onSubmit,
  onCancel,
}: BookFormProps) {
  const [form, setForm] = useState<BookFormValues>({
    title: initialData?.title ?? "",
    subtitle: initialData?.subtitle ?? "",
    isbn: initialData?.isbn ?? "",
    description: initialData?.description ?? "",
    authorId: initialData?.authorId ?? "",
    categoryId: initialData?.categoryId ?? "",
    publisher: initialData?.publisher ?? "",
    publicationYear: initialData?.publicationYear ?? "",
    pages: initialData?.pages ?? "",
    coverImage: initialData?.coverImage ?? "",
    pdfFile: initialData?.pdfFile ?? "",
    publicationStatus: initialData?.publicationStatus ?? "DRAFT",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof BookFormValues, string>>
  >({});

  const updateField = <K extends keyof BookFormValues>(
    field: K,
    value: BookFormValues[K],
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!form.title.trim()) {
      newErrors.title = "Book title is required.";
    }

    if (!form.isbn.trim()) {
      newErrors.isbn = "ISBN is required.";
    }

    if (!form.authorId) {
      newErrors.authorId = "Please select an author.";
    }

    if (!form.categoryId) {
      newErrors.categoryId = "Please select a category.";
    }

    if (!form.description.trim()) {
      newErrors.description = "Description is required.";
    }

    if (
      form.publicationYear !== "" &&
      (form.publicationYear < 0 ||
        form.publicationYear > new Date().getFullYear())
    ) {
      newErrors.publicationYear = "Please enter a valid year.";
    }

    if (form.pages !== "" && form.pages <= 0) {
      newErrors.pages = "Pages must be greater than zero.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSubmit(form);
  };

  const authorOptions = authors
    .filter((author) => author.status === "active")
    .map((author) => ({
      label: author.name,
      value: author.id,
    }));

  const categoryOptions = categories.map((category) => ({
    label: category.name,
    value: category.id,
  }));

  const publicationOptions = [
    { label: "Draft", value: "DRAFT" },
    { label: "Published", value: "PUBLISHED" },
    { label: "Hidden", value: "HIDDEN" },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-[#5B4632]">
            Basic Information
          </h3>
          <p className="mt-1 text-sm text-[#817B6F]">
            Enter the main information about this book.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Input
            label="Book Title"
            placeholder="Enter book title"
            value={form.title}
            onChange={(event) => {
              updateField("title", event.target.value);
              setErrors((previous) => ({ ...previous, title: undefined }));
            }}
            error={errors.title}
            required
          />

          <Input
            label="Subtitle"
            placeholder="Enter subtitle (optional)"
            value={form.subtitle}
            onChange={(event) => updateField("subtitle", event.target.value)}
          />

          <Input
            label="ISBN"
            placeholder="Enter ISBN"
            value={form.isbn}
            onChange={(event) => {
              updateField("isbn", event.target.value);
              setErrors((previous) => ({ ...previous, isbn: undefined }));
            }}
            error={errors.isbn}
            required
          />

          <Input
            label="Publisher"
            placeholder="Enter publisher name"
            value={form.publisher}
            onChange={(event) => updateField("publisher", event.target.value)}
          />
        </div>

        <Textarea
          label="Description"
          placeholder="Write a short description about this book..."
          value={form.description}
          onChange={(event) => {
            updateField("description", event.target.value);
            setErrors((previous) => ({
              ...previous,
              description: undefined,
            }));
          }}
          error={errors.description}
          rows={4}
          required
        />
      </section>

      <div className="border-t border-[#E8E5D9]" />

      <section className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-[#5B4632]">
            Book Details
          </h3>
          <p className="mt-1 text-sm text-[#817B6F]">
            Assign an author and category to this book.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Select
            label="Author"
            value={form.authorId}
            onChange={(event) => {
              updateField("authorId", event.target.value);
              setErrors((previous) => ({
                ...previous,
                authorId: undefined,
              }));
            }}
            options={authorOptions}
            placeholder="Select an author"
            error={errors.authorId}
            required
          />

          <Select
            label="Category"
            value={form.categoryId}
            onChange={(event) => {
              updateField("categoryId", event.target.value);
              setErrors((previous) => ({
                ...previous,
                categoryId: undefined,
              }));
            }}
            options={categoryOptions}
            placeholder="Select a category"
            error={errors.categoryId}
            required
          />

          <Input
            label="Publication Year"
            type="number"
            placeholder="e.g. 2026"
            value={form.publicationYear}
            onChange={(event) =>
              updateField(
                "publicationYear",
                event.target.value === "" ? "" : Number(event.target.value),
              )
            }
            error={errors.publicationYear}
          />

          <Input
            label="Number of Pages"
            type="number"
            placeholder="e.g. 250"
            value={form.pages}
            onChange={(event) =>
              updateField(
                "pages",
                event.target.value === "" ? "" : Number(event.target.value),
              )
            }
            error={errors.pages}
          />
        </div>
      </section>

      <div className="border-t border-[#E8E5D9]" />

      <section className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-[#5B4632]">
            Book Files
          </h3>
          <p className="mt-1 text-sm text-[#817B6F]">
            Provide the URLs for the book cover and PDF file.
          </p>
        </div>

        <Input
          label="Cover Image URL"
          placeholder="https://example.com/book-cover.jpg"
          value={form.coverImage}
          onChange={(event) => updateField("coverImage", event.target.value)}
        />

        <Input
          label="PDF File URL"
          placeholder="https://example.com/book.pdf"
          value={form.pdfFile}
          onChange={(event) => updateField("pdfFile", event.target.value)}
        />
      </section>

      <div className="border-t border-[#E8E5D9]" />

      <section className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-[#5B4632]">
            Publication Status
          </h3>
          <p className="mt-1 text-sm text-[#817B6F]">
            Choose whether this book is published, saved as a draft, or hidden.
          </p>
        </div>

        <Select
          label="Status"
          value={form.publicationStatus}
          onChange={(event) =>
            updateField(
              "publicationStatus",
              event.target.value as BookFormValues["publicationStatus"],
            )
          }
          options={publicationOptions}
        />
      </section>

      <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#E8E5D9] pt-5 sm:flex-row">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button type="submit">
          {initialData ? "Save Changes" : "Create Book"}
        </Button>
      </div>
    </form>
  );
}
