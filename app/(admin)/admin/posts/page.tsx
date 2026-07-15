"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { posts } from "@/lib/mock-data";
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

export default function AdminPostsPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  const toggleAll = () => {
    setSelected(selected.length === filtered.length ? [] : filtered.map((p) => p.id));
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-dash-text">All Posts</h1>
      <p className="mt-1 text-sm text-dash-muted">Manage every post on the platform</p>

      <div className="mt-6 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-dash-muted" />
          <input
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-dash-border bg-dash-surface pl-10 pr-4 py-2 text-sm"
          />
        </div>
        {selected.length > 0 && (
          <div className="flex gap-2">
            <Button variant="dashOutline" size="sm">
              Unpublish ({selected.length})
            </Button>
            <Button variant="dashOutline" size="sm" className="text-red-500">
              Delete ({selected.length})
            </Button>
          </div>
        )}
      </div>

      <div className="mt-6">
        <DataTable>
          <DataTableHeader>
            <Th>
              <input
                type="checkbox"
                checked={selected.length === filtered.length && filtered.length > 0}
                onChange={toggleAll}
                className="rounded"
              />
            </Th>
            <Th>Title</Th>
            <Th>Author</Th>
            <Th>Category</Th>
            <Th>Status</Th>
            <Th>Date</Th>
            <Th>Views</Th>
          </DataTableHeader>
          <DataTableBody>
            {filtered.map((post) => (
              <tr key={post.id}>
                <Td>
                  <input
                    type="checkbox"
                    checked={selected.includes(post.id)}
                    onChange={() =>
                      setSelected((prev) =>
                        prev.includes(post.id)
                          ? prev.filter((id) => id !== post.id)
                          : [...prev, post.id]
                      )
                    }
                    className="rounded"
                  />
                </Td>
                <Td>
                  <span className="font-medium">{post.title}</span>
                </Td>
                <Td className="text-dash-muted">{post.author.name}</Td>
                <Td className="text-dash-muted">{post.category.name}</Td>
                <Td>
                  <StatusBadge status={post.status} />
                </Td>
                <Td className="text-dash-muted">
                  {formatDate(post.publishedAt || post.createdAt)}
                </Td>
                <Td className="text-dash-muted">{post.views.toLocaleString()}</Td>
              </tr>
            ))}
          </DataTableBody>
        </DataTable>
      </div>
    </div>
  );
}
