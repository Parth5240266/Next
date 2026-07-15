import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  change,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string | number;
  change?: string;
  icon?: React.ComponentType<{ className?: string }>;
  accent?: "emerald" | "blue" | "amber" | "violet" | "rose";
}) {
  const accents = {
    emerald: "text-emerald-600 bg-emerald-500/10",
    blue: "text-blue-600 bg-blue-500/10",
    amber: "text-amber-600 bg-amber-500/10",
    violet: "text-violet-600 bg-violet-500/10",
    rose: "text-rose-600 bg-rose-500/10",
  };

  return (
    <div className="rounded-xl border border-dash-border bg-dash-surface p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-dash-muted">{label}</p>
        {Icon && accent && (
          <div className={cn("rounded-lg p-2", accents[accent])}>
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
      <p className="mt-2 text-2xl font-semibold text-dash-text">{value}</p>
      {change && <p className="mt-1 text-xs text-dash-muted">{change}</p>}
    </div>
  );
}
