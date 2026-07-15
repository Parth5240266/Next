"use client";

import { useState } from "react";
import { Search, MoreHorizontal } from "lucide-react";
import { users } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import { RoleBadge, StatusBadge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import {
  DataTable,
  DataTableHeader,
  DataTableBody,
  Th,
  Td,
} from "@/components/dashboard/data-table";
import { Button } from "@/components/ui/button";

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  const filtered = users
    .filter((u) => roleFilter === "all" || u.role === roleFilter)
    .filter(
      (u) =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div>
      <h1 className="text-2xl font-semibold text-dash-text">Users</h1>
      <p className="mt-1 text-sm text-dash-muted">Manage all platform users</p>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-dash-muted" />
          <input
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-dash-border bg-dash-surface pl-10 pr-4 py-2 text-sm"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="rounded-lg border border-dash-border bg-dash-surface px-3 py-2 text-sm"
        >
          <option value="all">All roles</option>
          <option value="admin">Admin</option>
          <option value="author">Author</option>
          <option value="reader">Reader</option>
        </select>
      </div>

      <div className="mt-6">
        <DataTable>
          <DataTableHeader>
            <Th>User</Th>
            <Th>Email</Th>
            <Th>Role</Th>
            <Th>Status</Th>
            <Th>Joined</Th>
            <Th className="text-right">Actions</Th>
          </DataTableHeader>
          <DataTableBody>
            {filtered.map((user) => (
              <tr key={user.id}>
                <Td>
                  <div className="flex items-center gap-3">
                    <Avatar src={user.avatar} name={user.name} size="sm" />
                    <span className="font-medium">{user.name}</span>
                  </div>
                </Td>
                <Td className="text-dash-muted">{user.email}</Td>
                <Td>
                  <RoleBadge role={user.role} />
                </Td>
                <Td>
                  <StatusBadge status={user.status} />
                </Td>
                <Td className="text-dash-muted">{formatDate(user.joinedAt)}</Td>
                <Td>
                  <div className="flex justify-end">
                    <Button variant="dashOutline" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </Td>
              </tr>
            ))}
          </DataTableBody>
        </DataTable>
      </div>
    </div>
  );
}
