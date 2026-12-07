"use client";

import { useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  BookUser,
  UserX,
  Trash2,
  AlertTriangle,
} from "lucide-react";

import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Pagination from "@/components/ui/Pagination";

import {
  UserTable,
  UserFilters,
  UserDetails,
} from "@/features/users";

import type { UserFilterValues } from "@/features/users/types";
import type { User } from "@/types";

import { mockUsers } from "@/mocks/data/users";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(mockUsers);

  const [filters, setFilters] = useState<UserFilterValues>({
    search: "",
    role: "",
    status: "",
  });

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [modalType, setModalType] = useState<"view" | "delete" | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.email.toLowerCase().includes(filters.search.toLowerCase());

      const matchesRole =
        filters.role === "" || user.role === filters.role;

      const matchesStatus =
        filters.status === "" || user.status === filters.status;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, filters]);

  const totalPages = Math.ceil(filteredUsers.length / pageSize);

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const totalUsers = users.length;
  const activeUsers = users.filter((user) => user.status === "active").length;
  const totalAuthors = users.filter((user) => user.role === "AUTHOR").length;
  const suspendedUsers = users.filter(
    (user) => user.status === "suspended",
  ).length;

  const closeModal = () => {
    setModalType(null);
    setSelectedUser(null);
  };

  const handleToggleStatus = (user: User) => {
    setUsers((previous) =>
      previous.map((item) =>
        item.id === user.id
          ? {
              ...item,
              status: item.status === "active" ? "suspended" : "active",
              updatedAt: new Date().toISOString(),
            }
          : item,
      ),
    );
  };

  const handleDeleteUser = () => {
    if (!selectedUser) return;

    setUsers((previous) =>
      previous.filter((user) => user.id !== selectedUser.id),
    );

    if (paginatedUsers.length === 1 && currentPage > 1) {
      setCurrentPage((page) => page - 1);
    }

    closeModal();
  };

  return (
    <DashboardLayout>
      <div className="w-full space-y-6">
        <PageHeader
          title="Users Management"
          description="View user accounts, manage account access, and remove accounts when necessary."
        />

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Total Users",
              value: totalUsers,
              icon: Users,
              color: "bg-[#E9EDDF] text-[#7D8D5B]",
            },
            {
              label: "Active Users",
              value: activeUsers,
              icon: UserCheck,
              color: "bg-[#EAF3E7] text-[#6F8D62]",
            },
            {
              label: "Authors",
              value: totalAuthors,
              icon: BookUser,
              color: "bg-[#F8EEDB] text-[#966F35]",
            },
            {
              label: "Suspended Users",
              value: suspendedUsers,
              icon: UserX,
              color: "bg-[#F8E8E5] text-[#C66B60]",
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-xl border border-[#E8E5D9] bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-[#817B6F]">
                    {stat.label}
                  </p>

                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.color}`}
                  >
                    <Icon size={20} />
                  </div>
                </div>

                <p className="mt-4 text-2xl font-bold text-[#5B4632]">
                  {stat.value.toLocaleString()}
                </p>
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <UserFilters
          filters={filters}
          onFilterChange={(nextFilters) => {
            setFilters(nextFilters);
            setCurrentPage(1);
          }}
        />

        {/* User Table */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-[#5B4632]">
                All Users
              </h2>
              <p className="text-sm text-[#817B6F]">
                Showing {filteredUsers.length} users
              </p>
            </div>
          </div>

          <UserTable
            users={paginatedUsers}
            onView={(user) => {
              setSelectedUser(user);
              setModalType("view");
            }}
            onToggleStatus={handleToggleStatus}
            onDelete={(user) => {
              setSelectedUser(user);
              setModalType("delete");
            }}
          />

          {filteredUsers.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </div>

      {/* View User Modal */}
      <Modal
        isOpen={modalType === "view"}
        onClose={closeModal}
        title="User Details"
      >
        {selectedUser && <UserDetails user={selectedUser} />}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={modalType === "delete"}
        onClose={closeModal}
        title="Delete User"
      >
        {selectedUser && (
          <div className="space-y-5">
            <div className="flex items-start gap-3 rounded-xl bg-[#F8E8E5] p-4">
              <AlertTriangle
                size={22}
                className="mt-0.5 shrink-0 text-[#C66B60]"
              />

              <div>
                <p className="font-semibold text-[#5B4632]">
                  Are you sure you want to delete this user?
                </p>
                <p className="mt-1 text-sm text-[#817B6F]">
                  This action will remove{" "}
                  <span className="font-semibold text-[#5B4632]">
                    {selectedUser.name}
                  </span>{" "}
                  from the current Users list. Database deletion is not
                  connected yet.
                </p>
              </div>
            </div>

            <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
              <Button variant="outline" onClick={closeModal}>
                Cancel
              </Button>

              <Button
                variant="danger"
                leftIcon={<Trash2 size={16} />}
                onClick={handleDeleteUser}
              >
                Delete User
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
}
