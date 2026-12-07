
"use client";

import { useMemo, useState } from "react";
import {
  Layers,
  BookOpen,
  FolderOpen,
  FolderX,
  Plus,
  Search,
  Trash2,
  AlertTriangle,
} from "lucide-react";

import type { Category } from "@/types/category";
import type { CategoryFormValues } from "@/features/categories/types";

import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

import {
  CategoryTable,
  CategoryForm,
  CategoryDetails,
} from "@/features/categories";

import { mockCategories } from "@/mocks/data/categories";
import { mockBooks } from "@/mocks/data/books";

type ModalMode = "create" | "edit" | "view" | "delete" | null;

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [selectedCategory, setSelectedCategory] =
    useState<Category | null>(null);

  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [search, setSearch] = useState("");
  const [formError, setFormError] = useState("");

  const bookCounts = useMemo(() => {
    return mockBooks.reduce<Record<string, number>>((counts, book) => {
      counts[book.categoryId] = (counts[book.categoryId] ?? 0) + 1;
      return counts;
    }, {});
  }, []);

  const filteredCategories = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return categories.filter(
      (category) =>
        category.name.toLowerCase().includes(keyword) ||
        category.description.toLowerCase().includes(keyword),
    );
  }, [categories, search]);

  const categoriesWithBooks = categories.filter(
    (category) => (bookCounts[category.id] ?? 0) > 0,
  ).length;

  const totalAssignedBooks = categories.reduce(
    (total, category) => total + (bookCounts[category.id] ?? 0),
    0,
  );

  const emptyCategories = categories.length - categoriesWithBooks;

  function closeModal() {
    setModalMode(null);
    setSelectedCategory(null);
    setFormError("");
  }

  function openCreateModal() {
    setSelectedCategory(null);
    setFormError("");
    setModalMode("create");
  }

  function openEditModal(category: Category) {
    setSelectedCategory(category);
    setFormError("");
    setModalMode("edit");
  }

  function handleSaveCategory(values: CategoryFormValues) {
    const duplicate = categories.some(
      (category) =>
        category.name.trim().toLowerCase() ===
          values.name.trim().toLowerCase() &&
        category.id !== selectedCategory?.id,
    );

    if (duplicate) {
      setFormError("A category with this name already exists.");
      return;
    }

    const now = new Date().toISOString();

    if (modalMode === "create") {
      const newCategory: Category = {
        id: `CAT-${Date.now()}`,
        name: values.name,
        description: values.description,
        createdAt: now,
        updatedAt: now,
      };

      setCategories((previous) => [...previous, newCategory]);
    }

    if (modalMode === "edit" && selectedCategory) {
      setCategories((previous) =>
        previous.map((category) =>
          category.id === selectedCategory.id
            ? {
                ...category,
                name: values.name,
                description: values.description,
                updatedAt: now,
              }
            : category,
        ),
      );
    }

    closeModal();
  }

  function handleDeleteCategory() {
    if (!selectedCategory) return;

    const assignedBooks = bookCounts[selectedCategory.id] ?? 0;

    if (assignedBooks > 0) return;

    setCategories((previous) =>
      previous.filter((category) => category.id !== selectedCategory.id),
    );

    closeModal();
  }

  const selectedBookCount = selectedCategory
    ? bookCounts[selectedCategory.id] ?? 0
    : 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <PageHeader
          title="Categories Management"
          description="Organize and manage book categories in your library."
          action={
            <Button
              variant="primary"
              leftIcon={<Plus size={18} />}
              onClick={openCreateModal}
            >
              Add Category
            </Button>
          }
        />

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Categories"
            value={categories.length}
            icon={<Layers size={21} />}
            iconClass="bg-[#E9EDDF] text-[#7D8D5B]"
          />

          <StatCard
            title="Categories with Books"
            value={categoriesWithBooks}
            icon={<FolderOpen size={21} />}
            iconClass="bg-[#F8F2E4] text-[#966F35]"
          />

          <StatCard
            title="Total Assigned Books"
            value={totalAssignedBooks}
            icon={<BookOpen size={21} />}
            iconClass="bg-[#FBEDE3] text-[#C66A26]"
          />

          <StatCard
            title="Empty Categories"
            value={emptyCategories}
            icon={<FolderX size={21} />}
            iconClass="bg-[#F1F0E8] text-[#817B6F]"
          />
        </div>

        {/* Search */}
        <div className="rounded-xl border border-[#E8E5D9] bg-white p-4">
          <div className="max-w-md">
            <Input
              placeholder="Search categories..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              leftIcon={<Search size={18} />}
            />
          </div>
        </div>

        {/* Category Table */}
        <div>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-[#3D382F]">
                All Categories
              </h3>
              <p className="mt-1 text-sm text-[#817B6F]">
                {filteredCategories.length} categories found
              </p>
            </div>
          </div>

          <CategoryTable
            categories={filteredCategories}
            bookCounts={bookCounts}
            onView={(category) => {
              setSelectedCategory(category);
              setModalMode("view");
            }}
            onEdit={openEditModal}
            onDelete={(category) => {
              setSelectedCategory(category);
              setModalMode("delete");
            }}
          />
        </div>
      </div>

      {/* Create / Edit Modal */}
      <Modal
        isOpen={modalMode === "create" || modalMode === "edit"}
        onClose={closeModal}
        title={
          modalMode === "edit" ? "Edit Category" : "Create Category"
        }
        description={
          modalMode === "edit"
            ? "Update the category information."
            : "Add a new category to organize your books."
        }
      >
        {formError && (
          <div className="mb-4 rounded-lg border border-[#C66B60]/30 bg-[#C66B60]/10 px-4 py-3 text-sm text-[#AD574D]">
            {formError}
          </div>
        )}

        <CategoryForm
          key={`${modalMode}-${selectedCategory?.id ?? "new"}`}
          initialData={
            modalMode === "edit" ? selectedCategory ?? undefined : undefined
          }
          onSubmit={handleSaveCategory}
          onCancel={closeModal}
        />
      </Modal>

      {/* View Details Modal */}
      <Modal
        isOpen={modalMode === "view" && Boolean(selectedCategory)}
        onClose={closeModal}
        title="Category Details"
        description="View category information and assigned books."
        size="lg"
      >
        {selectedCategory && (
          <CategoryDetails
            category={selectedCategory}
            books={mockBooks}
            onEdit={openEditModal}
            onClose={closeModal}
          />
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={modalMode === "delete" && Boolean(selectedCategory)}
        onClose={closeModal}
        title="Delete Category"
        description="Review the category before deleting it."
        size="sm"
      >
        {selectedCategory && (
          <div className="space-y-5">
            <div className="flex gap-3 rounded-xl border border-[#E8E5D9] bg-[#F8F7F1] p-4">
              <AlertTriangle
                size={22}
                className="shrink-0 text-[#C66A26]"
              />

              <div>
                <p className="text-sm font-semibold text-[#3D382F]">
                  {selectedCategory.name}
                </p>

                <p className="mt-1 text-sm text-[#817B6F]">
                  {selectedCategory.description}
                </p>
              </div>
            </div>

            {selectedBookCount > 0 ? (
              <div className="rounded-lg border border-[#C66B60]/30 bg-[#C66B60]/10 p-4">
                <p className="text-sm font-semibold text-[#AD574D]">
                  Cannot delete this category
                </p>

                <p className="mt-1 text-sm text-[#817B6F]">
                  {selectedBookCount} book(s) are currently assigned to
                  this category. Reassign those books before deleting it.
                </p>
              </div>
            ) : (
              <p className="text-sm text-[#817B6F]">
                Are you sure you want to delete this category? This action
                cannot be undone.
              </p>
            )}

            <div className="flex justify-end gap-3 border-t border-[#E8E5D9] pt-4">
              <Button variant="outline" onClick={closeModal}>
                Cancel
              </Button>

              <Button
                variant="danger"
                leftIcon={<Trash2 size={16} />}
                disabled={selectedBookCount > 0}
                onClick={handleDeleteCategory}
              >
                Delete Category
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
}

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  iconClass: string;
}

function StatCard({
  title,
  value,
  icon,
  iconClass,
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-[#E8E5D9] bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-[#817B6F]">{title}</p>
          <p className="mt-2 text-2xl font-bold text-[#5B4632]">
            {value.toLocaleString()}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
