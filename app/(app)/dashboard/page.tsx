import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/common/stat-card";
import { stats, recentActivity } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-sky-700">Overview</p>
          <h1 className="text-2xl font-semibold text-slate-900">
            Document Intelligence Summary
          </h1>
          <p className="text-sm text-slate-600">
            Unified view of ingestion, processing, duplicates, and chat activity.
          </p>
        </div>
        <Badge tone="info">Live mock data</Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between pb-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">Recent Activity</p>
              <p className="text-xs text-slate-500">Latest document events</p>
            </div>
            <Badge tone="neutral">AI powered</Badge>
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div
                key={activity.title}
                className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {activity.title}
                  </p>
                  <p className="text-xs text-slate-500">{activity.meta}</p>
                </div>
                <Badge tone="success">{activity.status}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-slate-900">Health & status</p>
            <p className="text-xs text-slate-500">
              Processing, duplicates, and chat readiness
            </p>
          </div>
          <div className="space-y-3">
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-sm font-semibold text-slate-900">Processing Queue</p>
              <p className="text-xs text-slate-500">Running with spare capacity</p>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-2/3 rounded-full bg-sky-500" />
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-sm font-semibold text-slate-900">Duplicate Watch</p>
              <p className="text-xs text-slate-500">128 potential duplicates</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="h-2 w-1/2 rounded-full bg-amber-400" />
                <div className="h-2 w-1/3 rounded-full bg-emerald-400" />
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-sm font-semibold text-slate-900">Chat Latency</p>
              <p className="text-xs text-slate-500">Optimized with cached context</p>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-4/5 rounded-full bg-emerald-500" />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

