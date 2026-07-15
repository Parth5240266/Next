import Link from "next/link";
import { Eye, MessageSquare, Heart, FileText, Pencil, Trash2, ExternalLink } from "lucide-react";
import { posts, users } from "@/lib/mock-data";
import { getAuthorStats } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/badge";
import {
  DataTable,
  DataTableHeader,
  DataTableBody,
  Th,
  Td,
} from "@/components/dashboard/data-table";
import { Button } from "@/components/ui/button";

const authorId = users[1].id;
const authorPosts = posts.filter((p) => p.author.id === authorId);
const stats = getAuthorStats(authorId);

export default function AuthorDashboardPage() {
  const recentPosts = authorPosts.slice(0, 5);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-dash-text">Dashboard</h1>
      <p className="mt-1 text-sm text-dash-muted">Overview of your writing activity</p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Posts" value={stats.totalPosts} icon={FileText} accent="emerald" />
        <StatCard
          label="Total Views"
          value={stats.totalViews.toLocaleString()}
          icon={Eye}
          accent="blue"
        />
        <StatCard
          label="Total Comments"
          value={stats.totalComments}
          icon={MessageSquare}
          accent="amber"
        />
        <StatCard
          label="Total Likes"
          value={stats.totalLikes}
          icon={Heart}
          accent="rose"
        />
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-dash-text">Recent Posts</h2>
          <Link href="/author/posts/new">
            <Button variant="dash" size="sm">
              New Post
            </Button>
          </Link>
        </div>
        <DataTable>
          <DataTableHeader>
            <Th>Title</Th>
            <Th>Status</Th>
            <Th>Date</Th>
            <Th>Views</Th>
            <Th className="text-right">Actions</Th>
          </DataTableHeader>
          <DataTableBody>
            {recentPosts.map((post) => (
              <tr key={post.id}>
                <Td>
                  <span className="font-medium">{post.title}</span>
                </Td>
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
