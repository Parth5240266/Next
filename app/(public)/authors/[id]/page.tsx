import { notFound } from "next/navigation";
import Link from "next/link";
import { AtSign, Code2, Globe } from "lucide-react";
import { getAuthorById, getPostsByAuthor } from "@/lib/mock-data";
import { Avatar } from "@/components/ui/avatar";
import { PostGrid } from "@/components/blog/post-card";
import { formatDate } from "@/lib/utils";

export default async function AuthorProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const author = getAuthorById(id);
  if (!author || (author.role !== "author" && author.role !== "admin")) notFound();

  const authorPosts = getPostsByAuthor(id);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
      <div className="flex flex-col sm:flex-row items-start gap-6 mb-12">
        <Avatar src={author.avatar} name={author.name} size="xl" />
        <div>
          <h1 className="text-3xl font-bold text-editorial-text">{author.name}</h1>
          {author.bio && (
            <p className="mt-2 text-editorial-muted max-w-xl leading-relaxed">{author.bio}</p>
          )}
          <p className="mt-2 text-sm text-editorial-muted">
            Member since {formatDate(author.joinedAt)}
          </p>
          {author.socialLinks && (
            <div className="mt-4 flex gap-3">
              {author.socialLinks.twitter && (
                <span className="flex items-center gap-1 text-sm text-editorial-muted">
                  <AtSign className="h-4 w-4" /> {author.socialLinks.twitter}
                </span>
              )}
              {author.socialLinks.github && (
                <span className="flex items-center gap-1 text-sm text-editorial-muted">
                  <Code2 className="h-4 w-4" /> {author.socialLinks.github}
                </span>
              )}
              {author.socialLinks.website && (
                <span className="flex items-center gap-1 text-sm text-editorial-muted">
                  <Globe className="h-4 w-4" /> {author.socialLinks.website}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <h2 className="text-xl font-semibold text-editorial-text mb-6">
        Published Articles ({authorPosts.length})
      </h2>
      {authorPosts.length > 0 ? (
        <PostGrid posts={authorPosts} />
      ) : (
        <p className="text-center text-editorial-muted py-16">No published articles yet.</p>
      )}
    </div>
  );
}
