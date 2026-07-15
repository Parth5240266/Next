"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Search } from "lucide-react";
import { searchPosts } from "@/lib/mock-data";
import { PostGrid } from "@/components/blog/post-card";
import { PostCardSkeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const results = query ? searchPosts(query) : [];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-editorial-text">Search</h1>
      <form className="mt-6" action="/search" method="GET">
        <div className="relative max-w-xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-editorial-muted" />
          <input
            name="q"
            defaultValue={query}
            placeholder="Search articles, authors..."
            className="w-full rounded-xl border border-editorial-border bg-editorial-surface pl-11 pr-4 py-3 text-editorial-text placeholder:text-editorial-muted focus:outline-none focus:ring-2 focus:ring-editorial-accent/20"
          />
        </div>
      </form>

      {query && (
        <p className="mt-6 text-sm text-editorial-muted">
          {results.length} result{results.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
        </p>
      )}

      <div className="mt-10">
        {!query ? (
          <p className="text-center text-editorial-muted py-16">
            Enter a search term to find articles.
          </p>
        ) : results.length > 0 ? (
          <PostGrid posts={results} />
        ) : (
          <EmptyState
            icon={Search}
            title="No results found"
            description={`We couldn't find any articles matching "${query}". Try different keywords.`}
          />
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <PostCardSkeleton key={i} />
          ))}
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
