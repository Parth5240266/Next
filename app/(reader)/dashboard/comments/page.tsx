import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { getUserComments } from "@/lib/mock-data";
import { currentUser } from "@/lib/mock-data";
import { formatRelativeDate } from "@/lib/utils";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function MyCommentsPage() {
  const userComments = getUserComments(currentUser.id);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-dash-text">My Comments</h1>
      <p className="mt-1 text-sm text-dash-muted">Comments you&apos;ve made across the platform</p>

      <div className="mt-8 space-y-4">
        {userComments.length > 0 ? (
          userComments.map((comment) => (
            <Card key={comment.id} variant="dash">
              <CardContent>
                <p className="text-sm text-dash-text leading-relaxed">{comment.content}</p>
                <div className="mt-3 flex items-center justify-between text-xs text-dash-muted">
                  <Link
                    href={`/blog/${comment.post.slug}`}
                    className="text-emerald-600 hover:underline font-medium"
                  >
                    {comment.post.title}
                  </Link>
                  <span>{formatRelativeDate(comment.createdAt)}</span>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <EmptyState
            icon={MessageSquare}
            title="No comments yet"
            description="Join the conversation by commenting on articles you enjoy."
            action={
              <Link href="/">
                <Button variant="dash">Browse articles</Button>
              </Link>
            }
          />
        )}
      </div>
    </div>
  );
}
