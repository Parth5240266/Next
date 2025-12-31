"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Brain,
  CopyCheck,
  Files,
  LayoutDashboard,
  MessageSquare,
  Settings,
  UploadCloud,
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/documents", label: "Documents", icon: Files },
  { href: "/upload", label: "Upload", icon: UploadCloud },
  { href: "/duplicates", label: "Duplicate Detection", icon: CopyCheck },
  { href: "/chat", label: "Chat with Documents", icon: MessageSquare },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen min-w-[240px] max-w-[260px] flex-col border-r border-slate-200 bg-white/90 px-4 py-6 backdrop-blur lg:flex">
      <Link href="/" className="flex items-center gap-3 px-2 pb-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
          <Brain className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">DocuSense AI</p>
          <p className="text-xs text-slate-500">Document Intelligence</p>
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-1">
        {links.map((link) => {
          const Icon = link.icon;
          const active =
            pathname === link.href || pathname?.startsWith(`${link.href}/`);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-sky-50 hover:text-slate-900",
                active && "bg-sky-100 text-slate-900 ring-1 ring-sky-200"
              )}
            >
              <Icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </div>

      <div className="mt-auto rounded-xl bg-sky-50 px-3 py-3 text-sm text-slate-700">
        <p className="font-semibold text-slate-900">Need guidance?</p>
        <p className="text-xs text-slate-600">
          View demo flows to see how DocuSense AI automates document pipelines.
        </p>
      </div>
    </aside>
  );
}

