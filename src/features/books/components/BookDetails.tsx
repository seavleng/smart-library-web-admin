
"use client";

import {
  BookOpen,
  Calendar,
  FileText,
  Hash,
  User,
  Building2,
  Layers,
} from "lucide-react";
import Image from "next/image";
import type { Book } from "@/types/book";
import type { Author } from "@/types/author";
import type { Category } from "@/types/category";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface BookDetailsProps {
  book: Book;
  author?: Author;
  category?: Category;
  onClose: () => void;
  onEdit: (book: Book) => void;
}

const publicationStatusStyles = {
  PUBLISHED: "success",
  DRAFT: "warning",
  HIDDEN: "danger",
} as const;

const availabilityStatusStyles = {
  available: "success",
  borrowed: "info",
  unavailable: "danger",
} as const;

function DetailItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string | number;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1F0E8] text-[#966F35]">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs text-[#817B6F]">{label}</p>
        <p className="mt-1 break-words text-sm font-medium text-[#5B4632]">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

export function BookDetails({
  book,
  author,
  category,
  onClose,
  onEdit,
}: BookDetailsProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-5 sm:flex-row">
        <div className="flex h-44 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F1F0E8]">
          {book.coverImage ? (
            <Image
              src={book.coverImage}
              alt={book.title}
              width={128}
              height={176}
              unoptimized
              className="h-full w-full object-cover"
            />
          ) : (
            <BookOpen size={48} className="text-[#9FAE77]" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-semibold text-[#3D382F]">
            {book.title}
          </h3>

          {book.subtitle && (
            <p className="mt-1 text-sm text-[#817B6F]">
              {book.subtitle}
            </p>
          )}

          <p className="mt-3 text-sm leading-6 text-[#817B6F]">
            {book.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant={publicationStatusStyles[book.publicationStatus]}>
              {book.publicationStatus}
            </Badge>

            <Badge variant={availabilityStatusStyles[book.status]}>
              {book.status}
            </Badge>
          </div>
        </div>
      </div>

      <div className="border-t border-[#E8E5D9]" />

      <section className="space-y-4">
        <h4 className="text-sm font-semibold text-[#5B4632]">
          Book Information
        </h4>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <DetailItem
            icon={<Hash size={17} />}
            label="ISBN"
            value={book.isbn}
          />

          <DetailItem
            icon={<User size={17} />}
            label="Author"
            value={author?.name}
          />

          <DetailItem
            icon={<Layers size={17} />}
            label="Category"
            value={category?.name}
          />

          <DetailItem
            icon={<Building2 size={17} />}
            label="Publisher"
            value={book.publisher}
          />

          <DetailItem
            icon={<Calendar size={17} />}
            label="Publication Year"
            value={book.publicationYear}
          />

          <DetailItem
            icon={<FileText size={17} />}
            label="Number of Pages"
            value={book.pages}
          />
        </div>
      </section>

      <div className="border-t border-[#E8E5D9]" />

      <section className="space-y-3">
        <h4 className="text-sm font-semibold text-[#5B4632]">
          Book Files
        </h4>

        <div className="flex flex-col gap-2 sm:flex-row">
          {book.pdfFile ? (
            <a
              href={book.pdfFile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#7D8D5B] hover:underline"
            >
              <FileText size={16} />
              Open PDF File
            </a>
          ) : (
            <p className="text-sm text-[#A6A092]">
              No PDF file provided.
            </p>
          )}
        </div>
      </section>

      <div className="border-t border-[#E8E5D9]" />

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <DetailItem
          icon={<Calendar size={17} />}
          label="Created At"
          value={new Date(book.createdAt).toLocaleDateString()}
        />

        <DetailItem
          icon={<Calendar size={17} />}
          label="Last Updated"
          value={new Date(book.updatedAt).toLocaleDateString()}
        />
      </section>

      <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#E8E5D9] pt-5 sm:flex-row">
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>

        <Button onClick={() => onEdit(book)}>
          Edit Book
        </Button>
      </div>
    </div>
  );
}
