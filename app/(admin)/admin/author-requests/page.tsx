"use client";

import { Check, X } from "lucide-react";
import { authorRequests } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/badge";
import {
  DataTable,
  DataTableHeader,
  DataTableBody,
  Th,
  Td,
} from "@/components/dashboard/data-table";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { PenSquare } from "lucide-react";

export default function AuthorRequestsPage() {
  const pending = authorRequests.filter((r) => r.status === "pending");

  return (
    <div>
      <h1 className="text-2xl font-semibold text-dash-text">Author Requests</h1>
      <p className="mt-1 text-sm text-dash-muted">Review reader requests to become authors</p>

      <div className="mt-6">
        {pending.length > 0 ? (
          <DataTable>
            <DataTableHeader>
              <Th>Applicant</Th>
              <Th>Message</Th>
              <Th>Activity</Th>
              <Th>Requested</Th>
              <Th>Status</Th>
              <Th className="text-right">Actions</Th>
            </DataTableHeader>
            <DataTableBody>
              {authorRequests.map((request) => (
                <tr key={request.id}>
                  <Td>
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={request.user.avatar}
                        name={request.user.name}
                        size="sm"
                      />
                      <div>
                        <p className="text-sm font-medium">{request.user.name}</p>
                        <p className="text-xs text-dash-muted">{request.user.email}</p>
                      </div>
                    </div>
                  </Td>
                  <Td>
                    <p className="text-sm max-w-xs">{request.message}</p>
                  </Td>
                  <Td className="text-sm text-dash-muted">
                    {request.commentCount} comments · {request.bookmarkCount} bookmarks
                  </Td>
                  <Td className="text-sm text-dash-muted">
                    {formatDate(request.requestedAt)}
                  </Td>
                  <Td>
                    <StatusBadge status={request.status} />
                  </Td>
                  <Td>
                    {request.status === "pending" && (
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="dashOutline" size="sm" className="text-emerald-600">
                          <Check className="h-3.5 w-3.5" />
                          Approve
                        </Button>
                        <Button variant="dashOutline" size="sm" className="text-red-500">
                          <X className="h-3.5 w-3.5" />
                          Reject
                        </Button>
                      </div>
                    )}
                  </Td>
                </tr>
              ))}
            </DataTableBody>
          </DataTable>
        ) : (
          <EmptyState
            icon={PenSquare}
            title="No pending requests"
            description="All author requests have been reviewed."
          />
        )}
      </div>
    </div>
  );
}
