
"use client";

import { useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  BookUser,
  UserX,
  Plus,
} from "lucide-react";

import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Pagination from "@/components/ui/Pagination";

import {
  UserTable,
  UserFilters,
  UserForm,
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
  const [modalType, setModalType] = useState<
    "create" | "edit" | "view" | null
  >(null);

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

  const handleCreateUser = (values: {
    name: string;
    email: string;
    role: "ADMIN" | "AUTHOR" | "READER";
    status: "active" | "inactive" | "suspended";
  }) => {
    const newUser: User = {
      id: `USR-${String(Date.now()).slice(-6)}`,
      name: values.name,
      email: values.email,
      role: values.role,
      status: values.status,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setUsers((previous) => [newUser, ...previous]);
    setCurrentPage(1);
    closeModal();
  };

  const handleUpdateUser = (values: {
    name: string;
    email: string;
    role: "ADMIN" | "AUTHOR" | "READER";
    status: "active" | "inactive" | "suspended";
  }) => {
    if (!selectedUser) return;

    setUsers((previous) =>
      previous.map((user) =>
        user.id === selectedUser.id
          ? {
              ...user,
              ...values,
              updatedAt: new Date().toISOString(),
            }
          : user,
      ),
    );

    closeModal();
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

  return (
    <DashboardLayout>
      <div className="w-full space-y-6">
        <PageHeader
          title="Users Management"
          description="Manage user accounts, roles, and account status."
          action={
            <Button
              leftIcon={<Plus size={18} />}
              onClick={() => {
                setSelectedUser(null);
                setModalType("create");
              }}
            >
              Add User
            </Button>
          }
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
            onEdit={(user) => {
              setSelectedUser(user);
              setModalType("edit");
            }}
            onToggleStatus={handleToggleStatus}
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

      {/* Create User Modal */}
      <Modal
        isOpen={modalType === "create"}
        onClose={closeModal}
        title="Add New User"
      >
        <UserForm
          onSubmit={handleCreateUser}
          onCancel={closeModal}
        />
      </Modal>

      {/* Edit User Modal */}
      <Modal
        isOpen={modalType === "edit"}
        onClose={closeModal}
        title="Edit User"
      >
        {selectedUser && (
          <UserForm
            user={selectedUser}
            onSubmit={handleUpdateUser}
            onCancel={closeModal}
          />
        )}
      </Modal>

      {/* View User Modal */}
      <Modal
        isOpen={modalType === "view"}
        onClose={closeModal}
        title="User Details"
      >
        {selectedUser && <UserDetails user={selectedUser} />}
      </Modal>
    </DashboardLayout>
  );
}
