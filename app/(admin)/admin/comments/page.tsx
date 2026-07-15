"use client";

import { Trash2, Flag } from "lucide-react";
import { comments } from "@/lib/mock-data";
import { formatRelativeDate } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import {
  DataTable,
  DataTableHeader,
  DataTableBody,
  Th,
  Td,
} from "@/components/dashboard/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AdminCommentsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-dash-text">Comment Moderation</h1>
      <p className="mt-1 text-sm text-dash-muted">Review and moderate all platform comments</p>

      <div className="mt-6">
        <DataTable>
          <DataTableHeader>
            <Th>Author</Th>
            <Th>Comment</Th>
            <Th>Post</Th>
            <Th>Date</Th>
            <Th className="text-right">Actions</Th>
          </DataTableHeader>
          <DataTableBody>
            {comments.map((comment) => (
              <tr key={comment.id}>
                <Td>
                  <div className="flex items-center gap-2">
                    <Avatar src={comment.author.avatar} name={comment.author.name} size="sm" />
                    <span className="text-sm">{comment.author.name}</span>
                  </div>
                </Td>
                <Td>
                  <p className="text-sm max-w-xs truncate">{comment.content}</p>
                </Td>
                <Td className="text-dash-muted text-sm max-w-[150px] truncate">
                  {comment.post.title}
                </Td>
                <Td className="text-dash-muted text-sm">
                  {formatRelativeDate(comment.createdAt)}
                </Td>
                <Td>
                  <div className="flex items-center justify-end gap-1">
                    {comment.flagged && <Badge variant="danger">Flagged</Badge>}
                    <Button variant="dashOutline" size="sm">
                      <Flag className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="dashOutline" size="sm">
                      <Trash2 className="h-3.5 w-3.5 text-red-500" />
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
