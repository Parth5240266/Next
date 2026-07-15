"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Category } from "@/lib/types";

export function CategoryFilter({
  categories,
  active,
  basePath = "/",
}: {
  categories: Category[];
  active?: string;
  basePath?: string;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      <Link
        href={basePath}
        className={cn(
          "shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
          !active
            ? "bg-editorial-accent text-white"
            : "bg-editorial-surface text-editorial-muted border border-editorial-border hover:border-editorial-accent/50"
        )}
      >
        All
      </Link>
      {categories.map((cat) => (
        <Link
          key={cat.id}
          href={`/category/${cat.slug}`}
          className={cn(
            "shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
            active === cat.slug
              ? "bg-editorial-accent text-white"
              : "bg-editorial-surface text-editorial-muted border border-editorial-border hover:border-editorial-accent/50"
          )}
        >
          {cat.name}
        </Link>
      ))}
    </div>
  );
}
