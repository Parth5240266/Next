"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  FileText,
  PenSquare,
  MessageSquare,
  User,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { siteConfig } from "@/lib/mock-data";

export interface SidebarItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function DashboardSidebar({
  items,
  title,
  accentColor = "emerald",
  backHref = "/",
}: {
  items: SidebarItem[];
  title: string;
  accentColor?: "emerald" | "indigo";
  backHref?: string;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const accent =
    accentColor === "indigo"
      ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
      : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-dash-surface border border-dash-border"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 border-r border-dash-border bg-dash-surface transition-transform lg:translate-x-0",
          collapsed ? "-translate-x-full" : "translate-x-0"
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center gap-2 border-b border-dash-border px-6">
            <Link href={backHref} className="text-lg font-bold text-dash-text">
              {siteConfig.name}
            </Link>
            <span className="text-xs text-dash-muted">/ {title}</span>
          </div>

          <nav className="flex-1 space-y-1 p-4">
            {items.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active ? accent : "text-dash-muted hover:text-dash-text hover:bg-dash-bg"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-dash-border p-4 space-y-2">
            <div className="flex items-center justify-between">
              <ThemeToggle />
              <Link
                href="/"
                className="flex items-center gap-2 text-sm text-dash-muted hover:text-dash-text"
              >
                <LogOut className="h-4 w-4" />
                Exit
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export const authorNavItems: SidebarItem[] = [
  { href: "/author", label: "Dashboard", icon: LayoutDashboard },
  { href: "/author/posts", label: "My Posts", icon: FileText },
  { href: "/author/posts/new", label: "New Post", icon: PenSquare },
  { href: "/author/comments", label: "Comments", icon: MessageSquare },
  { href: "/author/profile", label: "Profile", icon: User },
];

export const adminNavItems: SidebarItem[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: User },
  { href: "/admin/posts", label: "Posts", icon: FileText },
  { href: "/admin/categories", label: "Categories & Tags", icon: FileText },
  { href: "/admin/comments", label: "Comments", icon: MessageSquare },
  { href: "/admin/author-requests", label: "Author Requests", icon: PenSquare },
  { href: "/admin/settings", label: "Settings", icon: LayoutDashboard },
];

export const readerNavItems: SidebarItem[] = [
  { href: "/dashboard/profile", label: "Profile", icon: User },
  { href: "/dashboard/bookmarks", label: "Bookmarks", icon: FileText },
  { href: "/dashboard/comments", label: "My Comments", icon: MessageSquare },
  { href: "/dashboard/settings", label: "Settings", icon: LayoutDashboard },
  { href: "/dashboard/become-author", label: "Become an Author", icon: PenSquare },
];
