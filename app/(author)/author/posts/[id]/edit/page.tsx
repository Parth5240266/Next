import { posts } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import { PostEditor } from "@/components/author/post-editor";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = posts.find((p) => p.id === id);
  if (!post) notFound();

  return <PostEditor mode="edit" initialTitle={post.title} initialSlug={post.slug} />;
}
