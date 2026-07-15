"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Search, PenLine, Shield } from "lucide-react";
import { siteConfig } from "@/lib/mock-data";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import type { UserRole } from "@/lib/types";
import { cn } from "@/lib/utils";

type NavRole = UserRole | "guest";

const navByRole: Record<NavRole, { href: string; label: string }[]> = {
  guest: [],
  reader: [
    { href: "/dashboard/bookmarks", label: "Bookmarks" },
    { href: "/dashboard/profile", label: "Profile" },
  ],
  author: [
    { href: "/author", label: "Dashboard" },
    { href: "/author/posts/new", label: "Write" },
  ],
  admin: [
    { href: "/admin", label: "Admin Panel" },
    { href: "/author", label: "Author Dashboard" },
  ],
};

export function PublicHeader({
  role = "guest",
  userName,
  userAvatar,
}: {
  role?: NavRole;
  userName?: string;
  userAvatar?: string;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const roleLinks = navByRole[role];

  return (
    <header className="sticky top-0 z-50 border-b border-editorial-border bg-editorial-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-editorial-text">
              {siteConfig.name}
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-sm text-editorial-muted hover:text-editorial-text transition-colors"
            >
              Home
            </Link>
            {roleLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-editorial-muted hover:text-editorial-text transition-colors flex items-center gap-1"
              >
                {link.label === "Write" && <PenLine className="h-3.5 w-3.5" />}
                {link.label === "Admin Panel" && <Shield className="h-3.5 w-3.5" />}
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/search"
            className="hidden sm:flex items-center gap-2 rounded-lg border border-editorial-border bg-editorial-surface px-3 py-1.5 text-sm text-editorial-muted hover:border-editorial-accent/50 transition-colors"
          >
            <Search className="h-4 w-4" />
            <span>Search...</span>
          </Link>
          <ThemeToggle />
          {role === "guest" ? (
            <div className="hidden sm:flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Log in
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="sm">Sign up</Button>
              </Link>
            </div>
          ) : (
            <Link href="/dashboard/profile" className="hidden sm:block">
              <Avatar src={userAvatar} name={userName || "User"} size="sm" />
            </Link>
          )}
          <button
            className="md:hidden p-2 text-editorial-muted"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-editorial-border bg-editorial-bg px-4 py-4 space-y-3">
          <Link href="/search" className="flex items-center gap-2 text-sm text-editorial-muted">
            <Search className="h-4 w-4" /> Search
          </Link>
          {roleLinks.map((link) => (
            <Link key={link.href} href={link.href} className="block text-sm">
              {link.label}
            </Link>
          ))}
          {role === "guest" && (
            <div className="flex gap-2 pt-2">
              <Link href="/login" className="flex-1">
                <Button variant="secondary" size="sm" className="w-full">
                  Log in
                </Button>
              </Link>
              <Link href="/signup" className="flex-1">
                <Button size="sm" className="w-full">
                  Sign up
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
