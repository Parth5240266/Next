import { CopyCheck, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { duplicateList } from "@/lib/mock-data";

export default function DuplicatesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-sky-700">Duplicate Detection</p>
          <h1 className="text-2xl font-semibold text-slate-900">
            Identify and resolve duplicates
          </h1>
          <p className="text-sm text-slate-600">
            Similarity scoring is pre-populated to show the UI only.
          </p>
        </div>
        <Badge tone="neutral">UI only</Badge>
      </div>

      <Card className="space-y-4">
        <div className="flex items-center gap-2">
          <CopyCheck className="h-5 w-5 text-sky-600" />
          <div>
            <p className="text-sm font-semibold text-slate-900">Detected pairs</p>
            <p className="text-xs text-slate-500">
              Highlighted original vs duplicate suggestions
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {duplicateList.map((item) => (
            <div
              key={item.duplicate}
              className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Badge tone="success">Original</Badge>
                  <p className="font-semibold text-slate-900">{item.original}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone="danger">Duplicate</Badge>
                  <p className="font-semibold text-slate-900">{item.duplicate}</p>
                </div>
                <p className="text-xs text-slate-500">
                  Similarity score {Math.round(item.similarity * 100)}%
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline">Keep One</Button>
                <Button variant="ghost">Suppress Duplicate</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="flex items-center gap-3">
        <ShieldCheck className="h-5 w-5 text-emerald-600" />
        <div>
          <p className="text-sm font-semibold text-slate-900">
            Confidence-based triage
          </p>
          <p className="text-xs text-slate-600">
            High confidence duplicates are highlighted. Actions are UI-only for demo.
          </p>
        </div>
      </Card>
    </div>
  );
}

