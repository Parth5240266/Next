import { cn } from "@/lib/utils";

const variants = {
  default: "bg-editorial-border/60 text-editorial-text",
  accent: "bg-editorial-accent/10 text-editorial-accent",
  success: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  warning: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  danger: "bg-red-500/10 text-red-600 dark:text-red-400",
  info: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  role: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
};

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function RoleBadge({ role }: { role: string }) {
  const map: Record<string, { label: string; variant: keyof typeof variants }> = {
    admin: { label: "Admin", variant: "danger" },
    author: { label: "Author", variant: "success" },
    reader: { label: "Reader", variant: "info" },
    guest: { label: "Guest", variant: "default" },
  };
  const { label, variant } = map[role] || map.guest;
  return <Badge variant={variant}>{label}</Badge>;
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; variant: keyof typeof variants }> = {
    published: { label: "Published", variant: "success" },
    draft: { label: "Draft", variant: "warning" },
    active: { label: "Active", variant: "success" },
    suspended: { label: "Suspended", variant: "warning" },
    banned: { label: "Banned", variant: "danger" },
    pending: { label: "Pending", variant: "warning" },
    approved: { label: "Approved", variant: "success" },
    rejected: { label: "Rejected", variant: "danger" },
    not_requested: { label: "Not Requested", variant: "default" },
  };
  const { label, variant } = map[status] || { label: status, variant: "default" as const };
  return <Badge variant={variant}>{label}</Badge>;
}
