import Link from "next/link";
import { Search } from "lucide-react";
import { getPublishedPosts, categories, siteConfig } from "@/lib/mock-data";
import { PostCard, PostGrid } from "@/components/blog/post-card";
import { CategoryFilter } from "@/components/blog/category-filter";

export default function HomePage() {
  const published = getPublishedPosts();
  const featured = published.find((p) => p.featured) || published[0];
  const latest = published.filter((p) => p.id !== featured?.id);

  return (
    <>
      {/* Hero / Featured */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-8">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-editorial-text tracking-tight leading-tight">
            {siteConfig.tagline}
          </h1>
          <p className="mt-4 text-lg text-editorial-muted max-w-2xl mx-auto">
            {siteConfig.description}
          </p>
          <Link
            href="/search"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-editorial-border bg-editorial-surface px-5 py-2.5 text-sm text-editorial-muted hover:border-editorial-accent/50 transition-colors"
          >
            <Search className="h-4 w-4" />
            Search articles...
          </Link>
        </div>

        {featured && (
          <div className="mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-editorial-accent mb-4">
              Featured
            </p>
            <PostCard post={featured} featured />
          </div>
        )}
      </section>

      {/* Category Filter + Latest Posts */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-editorial-text">Latest Stories</h2>
        </div>
        <CategoryFilter categories={categories} />
        <div className="mt-8">
          <PostGrid posts={latest} />
        </div>
      </section>
    </>
  );
}
