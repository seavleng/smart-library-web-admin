
"use client";

import { useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  Clock,
  BookOpen,
} from "lucide-react";

import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";

import {
  AuthorTable,
  AuthorFilters,
  AuthorForm,
  AuthorDetails,
  AuthorApplicationTable,
  AuthorApplicationFilters,
  AuthorApplicationDetails,
} from "@/features/authors";

import type { AuthorFilterValues } from "@/features/authors/types";
import type { Author } from "@/types/author";

import type {
  AuthorApplication,
  AuthorApplicationStatus,
} from "@/features/authors/author-application.types";

import type { AuthorApplicationFilterValues } from "@/features/authors/components/AuthorApplicationFilters";

import { mockAuthors } from "@/mocks/data/authors";
import { mockAuthorApplications } from "@/mocks/data/author-applications";

import Button from "@/components/ui/Button";

import Modal from "@/components/ui/Modal";

type ActiveTab = "authors" | "applications";

export default function AuthorsPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("authors");

  const [authors, setAuthors] = useState<Author[]>(mockAuthors);
  const [applications, setApplications] =
    useState<AuthorApplication[]>(mockAuthorApplications);

  const [authorFilters, setAuthorFilters] =
    useState<AuthorFilterValues>({ search: "" });

  const [applicationFilters, setApplicationFilters] =
    useState<AuthorApplicationFilterValues>({
      search: "",
      status: "",
    });

  const [selectedAuthor, setSelectedAuthor] = useState<Author | null>(null);
  const [editingAuthor, setEditingAuthor] = useState<Author | null>(null);

  const [selectedApplication, setSelectedApplication] =
    useState<AuthorApplication | null>(null);

  const [authorModalOpen, setAuthorModalOpen] = useState(false);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [applicationModalOpen, setApplicationModalOpen] = useState(false);

  const filteredAuthors = useMemo(() => {
    const search = authorFilters.search.toLowerCase().trim();

    return authors.filter((author) => {
      return (
        author.name.toLowerCase().includes(search) ||
        author.email.toLowerCase().includes(search)
      );
    });
  }, [authors, authorFilters]);

  const filteredApplications = useMemo(() => {
    const search = applicationFilters.search.toLowerCase().trim();

    return applications.filter((application) => {
      const matchesSearch =
        application.fullName.toLowerCase().includes(search) ||
        application.email.toLowerCase().includes(search);

      const matchesStatus =
        applicationFilters.status === "" ||
        application.status === applicationFilters.status;

      return matchesSearch && matchesStatus;
    });
  }, [applications, applicationFilters]);

  const pendingApplications = applications.filter(
    (application) => application.status === "PENDING",
  ).length;

  const activeAuthors = authors.filter(
    (author) => author.status === "active",
  ).length;

  const handleSaveAuthor = (values: {
    name: string;
    email: string;
    biography: string;
    profileImage: string;
  }) => {
    if (editingAuthor) {
      setAuthors((previous) =>
        previous.map((author) =>
          author.id === editingAuthor.id
            ? { ...author, ...values, updatedAt: new Date().toISOString() }
            : author,
        ),
      );
    } else {
      const newAuthor: Author = {
        id: `AUT-${String(authors.length + 1).padStart(3, "0")}`,
        userId: "",
        ...values,
        totalBooks: 0,
        status: "active",
        joinedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setAuthors((previous) => [...previous, newAuthor]);
    }

    setAuthorModalOpen(false);
    setEditingAuthor(null);
  };

  const handleToggleAuthorStatus = (author: Author) => {
    setAuthors((previous) =>
      previous.map((item) =>
        item.id === author.id
          ? {
              ...item,
              status: item.status === "active" ? "inactive" : "active",
              updatedAt: new Date().toISOString(),
            }
          : item,
      ),
    );
  };

  const handleApplicationDecision = (
    application: AuthorApplication,
    status: Extract<AuthorApplicationStatus, "APPROVED" | "REJECTED">,
  ) => {
    const now = new Date().toISOString();

    setApplications((previous) =>
      previous.map((item) =>
        item.id === application.id
          ? {
              ...item,
              status,
              reviewedBy: "USR-001",
              reviewedAt: now,
              updatedAt: now,
            }
          : item,
      ),
    );

    if (status === "APPROVED") {
      const alreadyExists = authors.some(
        (author) => author.userId === application.userId,
      );

      if (!alreadyExists) {
        const newAuthor: Author = {
          id: `AUT-${String(authors.length + 1).padStart(3, "0")}`,
          userId: application.userId,
          name: application.fullName,
          email: application.email,
          biography: application.biography,
          profileImage: "",
          totalBooks: 0,
          status: "active",
          joinedAt: now,
          createdAt: now,
          updatedAt: now,
        };

        setAuthors((previous) => [...previous, newAuthor]);
      }
    }

    setApplicationModalOpen(false);
    setSelectedApplication(null);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <PageHeader
          title="Authors Management"
          description="Manage authors and review author applications."
          action={
            activeTab === "authors" ? (
              <Button
                onClick={() => {
                  setEditingAuthor(null);
                  setAuthorModalOpen(true);
                }}
              >
                Add Author
              </Button>
            ) : undefined
          }
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl border border-[#E8E5D9] bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#817B6F]">Total Authors</p>
              <Users className="text-[#9FAE77]" size={20} />
            </div>
            <p className="mt-3 text-2xl font-bold text-[#3D382F]">
              {authors.length}
            </p>
          </div>

          <div className="rounded-xl border border-[#E8E5D9] bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#817B6F]">Active Authors</p>
              <UserCheck className="text-[#6F8D62]" size={20} />
            </div>
            <p className="mt-3 text-2xl font-bold text-[#3D382F]">
              {activeAuthors}
            </p>
          </div>

          <div className="rounded-xl border border-[#E8E5D9] bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#817B6F]">Pending Applications</p>
              <Clock className="text-[#D5A34F]" size={20} />
            </div>
            <p className="mt-3 text-2xl font-bold text-[#3D382F]">
              {pendingApplications}
            </p>
          </div>

          <div className="rounded-xl border border-[#E8E5D9] bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#817B6F]">Total Books</p>
              <BookOpen className="text-[#966F35]" size={20} />
            </div>
            <p className="mt-3 text-2xl font-bold text-[#3D382F]">
              {authors.reduce((total, author) => total + author.totalBooks, 0)}
            </p>
          </div>
        </div>

        <div className="flex gap-2 border-b border-[#E8E5D9]">
          <button
            type="button"
            onClick={() => setActiveTab("authors")}
            className={`border-b-2 px-5 py-3 text-sm font-medium transition-colors ${
              activeTab === "authors"
                ? "border-[#9FAE77] text-[#5B4632]"
                : "border-transparent text-[#817B6F] hover:text-[#3D382F]"
            }`}
          >
            Authors
            <span className="ml-2 rounded-full bg-[#F1F0E8] px-2 py-0.5 text-xs">
              {authors.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("applications")}
            className={`border-b-2 px-5 py-3 text-sm font-medium transition-colors ${
              activeTab === "applications"
                ? "border-[#9FAE77] text-[#5B4632]"
                : "border-transparent text-[#817B6F] hover:text-[#3D382F]"
            }`}
          >
            Applications
            {pendingApplications > 0 && (
              <span className="ml-2 rounded-full bg-[#F9F2DF] px-2 py-0.5 text-xs text-[#966F35]">
                {pendingApplications}
              </span>
            )}
          </button>
        </div>

        {activeTab === "authors" ? (
          <div className="space-y-4">
            <AuthorFilters
              filters={authorFilters}
              onFilterChange={setAuthorFilters}
            />

            <AuthorTable
              authors={filteredAuthors}
              onView={(author) => {
                setSelectedAuthor(author);
                setDetailsModalOpen(true);
              }}
              onEdit={(author) => {
                setEditingAuthor(author);
                setAuthorModalOpen(true);
              }}
              onToggleStatus={handleToggleAuthorStatus}
            />
          </div>
        ) : (
          <div className="space-y-4">
            <AuthorApplicationFilters
              filters={applicationFilters}
              onFilterChange={setApplicationFilters}
            />

            <AuthorApplicationTable
              applications={filteredApplications}
              onView={(application) => {
                setSelectedApplication(application);
                setApplicationModalOpen(true);
              }}
            />
          </div>
        )}

        <Modal
          isOpen={authorModalOpen}
          onClose={() => {
            setAuthorModalOpen(false);
            setEditingAuthor(null);
          }}
          title={editingAuthor ? "Edit Author" : "Add Author"}
        >
          <AuthorForm
            author={editingAuthor ?? undefined}
            onSubmit={handleSaveAuthor}
            onCancel={() => {
              setAuthorModalOpen(false);
              setEditingAuthor(null);
            }}
          />
        </Modal>

        <Modal
          isOpen={detailsModalOpen}
          onClose={() => {
            setDetailsModalOpen(false);
            setSelectedAuthor(null);
          }}
          title="Author Details"
        >
          {selectedAuthor && (
            <AuthorDetails author={selectedAuthor} />
          )}
        </Modal>

        <Modal
          isOpen={applicationModalOpen}
          onClose={() => {
            setApplicationModalOpen(false);
            setSelectedApplication(null);
          }}
          title="Author Application Details"
        >
          {selectedApplication && (
            <AuthorApplicationDetails
              application={selectedApplication}
              onClose={() => {
                setApplicationModalOpen(false);
                setSelectedApplication(null);
              }}
              onApprove={(application) =>
                handleApplicationDecision(application, "APPROVED")
              }
              onReject={(application) =>
                handleApplicationDecision(application, "REJECTED")
              }
            />
          )}
        </Modal>
      </div>
    </DashboardLayout>
  );
}
