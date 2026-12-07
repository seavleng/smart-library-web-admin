
"use client";

import { useMemo, useState } from "react";
import {
  Bell,
  Send,
  FileText,
  Users,
  Plus,
  Trash2,
  AlertTriangle,
} from "lucide-react";

import type {
  Notification,
  NotificationFormValues,
  NotificationFilterValues,
} from "@/features/notifications/types";

import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

import {
  NotificationTable,
  NotificationFilters,
  NotificationForm,
  NotificationDetails,
} from "@/features/notifications";

import { mockNotifications } from "@/mocks/data/notifications";

type ModalMode = "create" | "edit" | "view" | "delete" | null;

const initialFilters: NotificationFilterValues = {
  search: "",
  type: "",
  target: "",
  status: "",
};

export default function NotificationsPage() {
  const [notifications, setNotifications] =
    useState<Notification[]>(mockNotifications);

  const [selectedNotification, setSelectedNotification] =
    useState<Notification | null>(null);

  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [filters, setFilters] =
    useState<NotificationFilterValues>(initialFilters);

  const filteredNotifications = useMemo(() => {
    const keyword = filters.search.trim().toLowerCase();

    return notifications.filter((notification) => {
      const matchesSearch =
        notification.title.toLowerCase().includes(keyword) ||
        notification.message.toLowerCase().includes(keyword) ||
        notification.id.toLowerCase().includes(keyword);

      const matchesType =
        !filters.type || notification.type === filters.type;

      const matchesTarget =
        !filters.target || notification.target === filters.target;

      const matchesStatus =
        !filters.status || notification.status === filters.status;

      return (
        matchesSearch &&
        matchesType &&
        matchesTarget &&
        matchesStatus
      );
    });
  }, [notifications, filters]);

  const publishedCount = notifications.filter(
    (item) => item.status === "PUBLISHED",
  ).length;

  const draftCount = notifications.filter(
    (item) => item.status === "DRAFT",
  ).length;

  const recipientGroups = new Set(
    notifications.map((item) => item.target),
  ).size;

  function closeModal() {
    setModalMode(null);
    setSelectedNotification(null);
  }

  function openCreateModal() {
    setSelectedNotification(null);
    setModalMode("create");
  }

  function openEditModal(notification: Notification) {
    setSelectedNotification(notification);
    setModalMode("edit");
  }

  function handleSaveNotification(values: NotificationFormValues) {
    const now = new Date().toISOString();

    if (modalMode === "create") {
      const newNotification: Notification = {
        id: `NOT-${Date.now()}`,
        ...values,
        publishedAt:
          values.status === "PUBLISHED" ? now : undefined,
        createdAt: now,
        updatedAt: now,
      };

      setNotifications((previous) => [
        newNotification,
        ...previous,
      ]);
    }

    if (modalMode === "edit" && selectedNotification) {
      setNotifications((previous) =>
        previous.map((notification) =>
          notification.id === selectedNotification.id
            ? {
                ...notification,
                ...values,
                publishedAt:
                  values.status === "PUBLISHED"
                    ? notification.publishedAt ?? now
                    : undefined,
                updatedAt: now,
              }
            : notification,
        ),
      );
    }

    closeModal();
  }

  function handlePublish(notification: Notification) {
    const now = new Date().toISOString();

    setNotifications((previous) =>
      previous.map((item) =>
        item.id === notification.id
          ? {
              ...item,
              status: "PUBLISHED",
              publishedAt: now,
              updatedAt: now,
            }
          : item,
      ),
    );
  }

  function handleDeleteNotification() {
    if (!selectedNotification) return;

    setNotifications((previous) =>
      previous.filter(
        (item) => item.id !== selectedNotification.id,
      ),
    );

    closeModal();
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <PageHeader
          title="Notifications Management"
          description="Create and manage announcements for readers and authors."
          action={
            <Button
              variant="primary"
              leftIcon={<Plus size={18} />}
              onClick={openCreateModal}
            >
              Create Notification
            </Button>
          }
        />

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Notifications"
            value={notifications.length}
            icon={<Bell size={21} />}
            iconClass="bg-[#E9EDDF] text-[#7D8D5B]"
          />

          <StatCard
            title="Published"
            value={publishedCount}
            icon={<Send size={21} />}
            iconClass="bg-[#E9EDDF] text-[#6F8D62]"
          />

          <StatCard
            title="Drafts"
            value={draftCount}
            icon={<FileText size={21} />}
            iconClass="bg-[#F8F2E4] text-[#966F35]"
          />

          <StatCard
            title="Target Groups"
            value={recipientGroups}
            icon={<Users size={21} />}
            iconClass="bg-[#FBEDE3] text-[#C66A26]"
          />
        </div>

        {/* Filters */}
        <NotificationFilters
          filters={filters}
          onChange={setFilters}
        />

        {/* Notification Table */}
        <div>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-[#3D382F]">
                All Notifications
              </h3>

              <p className="mt-1 text-sm text-[#817B6F]">
                {filteredNotifications.length} notifications found
              </p>
            </div>
          </div>

          <NotificationTable
            notifications={filteredNotifications}
            onView={(notification) => {
              setSelectedNotification(notification);
              setModalMode("view");
            }}
            onEdit={openEditModal}
            onDelete={(notification) => {
              setSelectedNotification(notification);
              setModalMode("delete");
            }}
            onPublish={handlePublish}
          />
        </div>
      </div>

      {/* Create / Edit Modal */}
      <Modal
        isOpen={
          modalMode === "create" || modalMode === "edit"
        }
        onClose={closeModal}
        title={
          modalMode === "edit"
            ? "Edit Notification"
            : "Create Notification"
        }
        description={
          modalMode === "edit"
            ? "Update notification information."
            : "Create an announcement for your library users."
        }
        size="lg"
      >
        <NotificationForm
          key={`${modalMode}-${selectedNotification?.id ?? "new"}`}
          notification={
            modalMode === "edit"
              ? selectedNotification
              : null
          }
          onSubmit={handleSaveNotification}
          onCancel={closeModal}
        />
      </Modal>

      {/* View Modal */}
      <Modal
        isOpen={
          modalMode === "view" &&
          Boolean(selectedNotification)
        }
        onClose={closeModal}
        title="Notification Details"
        description="View notification information."
        size="lg"
      >
        {selectedNotification && (
          <NotificationDetails
            notification={selectedNotification}
          />
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={
          modalMode === "delete" &&
          Boolean(selectedNotification)
        }
        onClose={closeModal}
        title="Delete Notification"
        description="Review before deleting this notification."
        size="sm"
      >
        {selectedNotification && (
          <div className="space-y-5">
            <div className="flex gap-3 rounded-xl border border-[#E8E5D9] bg-[#F8F7F1] p-4">
              <AlertTriangle
                size={22}
                className="shrink-0 text-[#C66A26]"
              />

              <div>
                <p className="text-sm font-semibold text-[#3D382F]">
                  {selectedNotification.title}
                </p>

                <p className="mt-1 text-sm text-[#817B6F]">
                  {selectedNotification.message}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#817B6F]">
              Are you sure you want to delete this notification?
              This action cannot be undone.
            </p>

            <div className="flex justify-end gap-3 border-t border-[#E8E5D9] pt-4">
              <Button variant="outline" onClick={closeModal}>
                Cancel
              </Button>

              <Button
                variant="danger"
                leftIcon={<Trash2 size={16} />}
                onClick={handleDeleteNotification}
              >
                Delete Notification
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
