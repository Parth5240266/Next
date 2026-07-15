import { notFound } from "next/navigation";
import { categories, getPostsByCategory } from "@/lib/mock-data";
import { PostGrid } from "@/components/blog/post-card";
import { CategoryFilter } from "@/components/blog/category-filter";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const posts = getPostsByCategory(slug);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-editorial-text">{category.name}</h1>
      <p className="mt-2 text-editorial-muted">
        {category.postCount} articles in this category
      </p>
      <div className="mt-8">
        <CategoryFilter categories={categories} active={slug} />
      </div>
      <div className="mt-10">
        {posts.length > 0 ? (
          <PostGrid posts={posts} />
        ) : (
          <p className="text-center text-editorial-muted py-16">No posts in this category yet.</p>
        )}
      </div>
    </div>
  );
}
