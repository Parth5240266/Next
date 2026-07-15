import { Users, FileText, MessageSquare, PenSquare, TrendingUp } from "lucide-react";
import {
  users,
  posts,
  comments,
  activityFeed,
  getPublishedPosts,
} from "@/lib/mock-data";
import { formatRelativeDate } from "@/lib/utils";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function AdminDashboardPage() {
  const publishedThisWeek = getPublishedPosts().filter((p) => {
    const date = new Date(p.publishedAt || p.createdAt);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return date >= weekAgo;
  }).length;

  const topPosts = getPublishedPosts()
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-dash-text">Admin Dashboard</h1>
      <p className="mt-1 text-sm text-dash-muted">Platform overview and activity</p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard label="Total Users" value={users.length} icon={Users} accent="blue" />
        <StatCard
          label="Total Authors"
          value={users.filter((u) => u.role === "author").length}
          icon={PenSquare}
          accent="violet"
        />
        <StatCard label="Total Posts" value={posts.length} icon={FileText} accent="emerald" />
        <StatCard label="Total Comments" value={comments.length} icon={MessageSquare} accent="amber" />
        <StatCard
          label="Published This Week"
          value={publishedThisWeek}
          icon={TrendingUp}
          accent="rose"
        />
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="dash">
          <CardHeader>
            <h2 className="font-medium text-dash-text">Top Performing Posts</h2>
          </CardHeader>
          <CardContent className="space-y-3">
            {topPosts.map((post, i) => (
              <div key={post.id} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <span className="text-dash-muted w-5">{i + 1}</span>
                  <span className="text-dash-text truncate max-w-[200px]">{post.title}</span>
                </div>
                <span className="text-dash-muted">{post.views.toLocaleString()} views</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card variant="dash">
          <CardHeader>
            <h2 className="font-medium text-dash-text">Recent Activity</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            {activityFeed.map((item) => (
              <div key={item.id} className="flex gap-3 text-sm">
                <div className="mt-1.5 h-2 w-2 rounded-full bg-indigo-500 shrink-0" />
                <div>
                  <p className="text-dash-text">{item.message}</p>
                  <p className="text-xs text-dash-muted mt-0.5">
                    {formatRelativeDate(item.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
