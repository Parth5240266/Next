import Link from "next/link";
import { formatRelativeDate } from "@/lib/utils";
import type { Comment } from "@/lib/types";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

function CommentItem({ comment }: { comment: Comment }) {
  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <Avatar src={comment.author.avatar} name={comment.author.name} size="sm" />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-editorial-text">
              {comment.author.name}
            </span>
            <span className="text-xs text-editorial-muted">
              {formatRelativeDate(comment.createdAt)}
            </span>
          </div>
          <p className="mt-1 text-sm text-editorial-text leading-relaxed">
            {comment.content}
          </p>
          <button className="mt-2 text-xs text-editorial-muted hover:text-editorial-accent">
            Reply
          </button>
        </div>
      </div>
      {comment.replies?.map((reply) => (
        <div key={reply.id} className="ml-10">
          <CommentItem comment={reply} />
        </div>
      ))}
    </div>
  );
}

export function CommentsSection({
  comments,
  postSlug,
}: {
  comments: Comment[];
  postSlug: string;
}) {
  return (
    <section className="mt-16 border-t border-editorial-border pt-12">
      <h2 className="text-xl font-semibold text-editorial-text mb-8">
        Comments ({comments.length})
      </h2>

      <div className="mb-8 rounded-xl border border-editorial-border bg-editorial-surface p-6">
        <Textarea placeholder="Share your thoughts..." rows={3} />
        <div className="mt-3 flex justify-end">
          <Button size="sm">Post Comment</Button>
        </div>
      </div>

      {comments.length === 0 ? (
        <p className="text-center text-sm text-editorial-muted py-8">
          No comments yet. Be the first to share your thoughts.{" "}
          <Link href="/login" className="text-editorial-accent hover:underline">
            Log in
          </Link>{" "}
          to comment.
        </p>
      ) : (
        <div className="space-y-8">
          {comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))}
        </div>
      )}
    </section>
  );
}
