"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Pencil, Trash2, ExternalLink } from "lucide-react";
import { posts, users } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/badge";
import {
  DataTable,
  DataTableHeader,
  DataTableBody,
  Th,
  Td,
} from "@/components/dashboard/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const authorId = users[1].id;

export default function AuthorPostsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "draft" | "published">("all");

  const authorPosts = posts
    .filter((p) => p.author.id === authorId)
    .filter((p) => statusFilter === "all" || p.status === statusFilter)
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-dash-text">My Posts</h1>
          <p className="mt-1 text-sm text-dash-muted">{authorPosts.length} posts</p>
        </div>
        <Link href="/author/posts/new">
          <Button variant="dash">New Post</Button>
        </Link>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-dash-muted" />
          <input
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-dash-border bg-dash-surface pl-10 pr-4 py-2 text-sm text-dash-text"
          />
        </div>
        <div className="flex gap-2">
          {(["all", "published", "draft"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`rounded-lg px-3 py-2 text-sm font-medium capitalize transition-colors ${
                statusFilter === s
                  ? "bg-emerald-500/10 text-emerald-600"
                  : "text-dash-muted hover:text-dash-text"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <DataTable>
          <DataTableHeader>
            <Th>Title</Th>
            <Th>Category</Th>
            <Th>Status</Th>
            <Th>Date</Th>
            <Th>Views</Th>
            <Th className="text-right">Actions</Th>
          </DataTableHeader>
          <DataTableBody>
            {authorPosts.map((post) => (
              <tr key={post.id}>
                <Td>
                  <span className="font-medium">{post.title}</span>
                </Td>
                <Td className="text-dash-muted">{post.category.name}</Td>
                <Td>
                  <StatusBadge status={post.status} />
                </Td>
                <Td className="text-dash-muted">
                  {formatDate(post.publishedAt || post.createdAt)}
                </Td>
                <Td className="text-dash-muted">{post.views.toLocaleString()}</Td>
                <Td>
                  <div className="flex items-center justify-end gap-1">
                    <Link href={`/author/posts/${post.id}/edit`}>
                      <Button variant="dashOutline" size="sm">
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                    {post.status === "published" && (
                      <Link href={`/blog/${post.slug}`}>
                        <Button variant="dashOutline" size="sm">
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                    )}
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
