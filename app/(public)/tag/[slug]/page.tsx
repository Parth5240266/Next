import { notFound } from "next/navigation";
import { tags, getPostsByTag } from "@/lib/mock-data";
import { PostGrid } from "@/components/blog/post-card";

export default async function TagPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tag = tags.find((t) => t.slug === slug);
  if (!tag) notFound();

  const posts = getPostsByTag(slug);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-editorial-text">#{tag.name}</h1>
      <p className="mt-2 text-editorial-muted">{tag.postCount} articles tagged</p>
      <div className="mt-10">
        {posts.length > 0 ? (
          <PostGrid posts={posts} />
        ) : (
          <p className="text-center text-editorial-muted py-16">No posts with this tag yet.</p>
        )}
      </div>
    </div>
  );
}
