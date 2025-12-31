import { Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { documents } from "@/lib/mock-data";

const statusTone: Record<string, "success" | "neutral" | "danger" | "warning"> = {
  Processed: "success",
  Pending: "warning",
  Duplicate: "danger",
};

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-sky-700">Documents</p>
          <h1 className="text-2xl font-semibold text-slate-900">
            Manage and review your library
          </h1>
          <p className="text-sm text-slate-600">
            Search, filter, and monitor processing states. UI only; no API calls.
          </p>
        </div>
      </div>

      <Card className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-1 items-center gap-2">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input placeholder="Search documents..." className="pl-9" />
            </div>
          </div>
          <Badge tone="neutral">Filters UI only</Badge>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200">
          <div className="grid grid-cols-5 bg-slate-50 px-4 py-3 text-xs font-semibold uppercase text-slate-500">
            <span>Document Name</span>
            <span>Type</span>
            <span>Source</span>
            <span>Status</span>
            <span className="text-right">Actions</span>
          </div>
          <div className="divide-y divide-slate-200">
            {documents.map((doc) => (
              <div
                key={doc.name}
                className="grid grid-cols-5 items-center px-4 py-3 text-sm"
              >
                <span className="font-semibold text-slate-900">{doc.name}</span>
                <span className="text-slate-700">{doc.type}</span>
                <span className="text-slate-700">{doc.source}</span>
                <Badge tone={statusTone[doc.status] || "neutral"}>{doc.status}</Badge>
                <div className="flex justify-end gap-2 text-xs">
                  <Badge tone="info">Open</Badge>
                  <Badge tone="neutral">Details</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

