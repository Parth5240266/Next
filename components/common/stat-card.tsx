import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  icon: LucideIcon;
}

export function StatCard({ label, value, change, icon: Icon }: StatCardProps) {
  return (
    <Card className="flex items-center justify-between gap-4">
      <div className="space-y-2">
        <p className="text-sm font-medium text-slate-600">{label}</p>
        <p className="text-3xl font-semibold text-slate-900">{value}</p>
        <p className="text-xs font-semibold text-emerald-600">{change}</p>
      </div>
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
        <Icon className="h-6 w-6" />
      </div>
    </Card>
  );
}

