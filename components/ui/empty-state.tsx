import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-16 px-4 text-center",
        className
      )}
    >
      <div className="mb-4 rounded-full bg-editorial-border/50 p-4">
        <Icon className="h-8 w-8 text-editorial-muted" />
      </div>
      <h3 className="text-lg font-semibold text-editorial-text">{title}</h3>
      {description && (
        <p className="mt-2 max-w-sm text-sm text-editorial-muted">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
