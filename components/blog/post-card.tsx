import Link from "next/link";
import Image from "next/image";
import { Clock } from "lucide-react";
import type { Post } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article className={featured ? "group" : "group"}>
      <Link href={`/blog/${post.slug}`} className="block">
        {post.coverImage && (
          <div
            className={`relative overflow-hidden rounded-xl mb-4 ${
              featured ? "aspect-[21/9]" : "aspect-[16/10]"
            }`}
          >
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes={featured ? "100vw" : "(max-width: 768px) 100vw, 33vw"}
            />
          </div>
        )}
        <Badge variant="accent" className="mb-2">
          {post.category.name}
        </Badge>
        <h3
          className={`font-semibold text-editorial-text group-hover:text-editorial-accent transition-colors ${
            featured ? "text-2xl sm:text-3xl leading-tight" : "text-lg leading-snug"
          }`}
        >
          {post.title}
        </h3>
        <p className="mt-2 text-sm text-editorial-muted line-clamp-2">{post.excerpt}</p>
        <div className="mt-4 flex items-center gap-3">
          <Avatar src={post.author.avatar} name={post.author.name} size="sm" />
          <div className="text-xs text-editorial-muted">
            <span className="font-medium text-editorial-text">{post.author.name}</span>
            <span className="mx-1.5">·</span>
            <span>{formatDate(post.publishedAt || post.createdAt)}</span>
            <span className="mx-1.5">·</span>
            <span className="inline-flex items-center gap-0.5">
              <Clock className="h-3 w-3" />
              {post.readTime} min read
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export function PostGrid({ posts }: { posts: Post[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
