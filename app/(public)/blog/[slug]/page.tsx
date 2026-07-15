import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import {
  getPostBySlug,
  getRelatedPosts,
  getCommentsForPost,
} from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ShareButtons } from "@/components/blog/share-buttons";
import { CommentsSection } from "@/components/blog/comments-section";
import { PostCard } from "@/components/blog/post-card";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || post.status !== "published") notFound();

  const related = getRelatedPosts(post);
  const postComments = getCommentsForPost(post.id);

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
      <Badge variant="accent" className="mb-4">
        {post.category.name}
      </Badge>
      <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-editorial-text leading-tight tracking-tight">
        {post.title}
      </h1>
      <p className="mt-4 text-lg text-editorial-muted leading-relaxed">{post.excerpt}</p>

      <div className="mt-8 flex items-center justify-between flex-wrap gap-4">
        <Link
          href={`/authors/${post.author.id}`}
          className="flex items-center gap-3 group"
        >
          <Avatar src={post.author.avatar} name={post.author.name} size="md" />
          <div>
            <p className="text-sm font-medium text-editorial-text group-hover:text-editorial-accent transition-colors">
              {post.author.name}
            </p>
            <p className="text-xs text-editorial-muted">
              {formatDate(post.publishedAt || post.createdAt)}
              <span className="mx-1.5">·</span>
              <span className="inline-flex items-center gap-0.5">
                <Clock className="h-3 w-3" />
                {post.readTime} min read
              </span>
            </p>
          </div>
        </Link>
        <ShareButtons title={post.title} url={`/blog/${post.slug}`} />
      </div>

      {post.coverImage && (
        <div className="relative aspect-[16/9] mt-10 rounded-xl overflow-hidden">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>
      )}

      <div
        className="prose-editorial mt-12"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <div className="mt-10 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <Link key={tag.id} href={`/tag/${tag.slug}`}>
            <Badge variant="default" className="hover:bg-editorial-accent/10 hover:text-editorial-accent cursor-pointer">
              #{tag.name}
            </Badge>
          </Link>
        ))}
      </div>

      <CommentsSection comments={postComments} postSlug={post.slug} />

      {related.length > 0 && (
        <section className="mt-16 border-t border-editorial-border pt-12">
          <h2 className="text-xl font-semibold text-editorial-text mb-8">Related Stories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
