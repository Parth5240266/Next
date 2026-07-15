"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { comments, users } from "@/lib/mock-data";
import { formatRelativeDate } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { EmptyState } from "@/components/ui/empty-state";
import { MessageSquare } from "lucide-react";

const authorId = users[1].id;
const authorPostIds = ["p1", "p2", "p5", "p7"];
const authorComments = comments.filter((c) => authorPostIds.includes(c.post.id));

export default function AuthorCommentsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-dash-text">Comments on My Posts</h1>
      <p className="mt-1 text-sm text-dash-muted">Manage and reply to reader comments</p>

      <div className="mt-8 space-y-4">
        {authorComments.length > 0 ? (
          authorComments.map((comment) => (
            <Card key={comment.id} variant="dash">
              <CardContent>
                <div className="flex gap-3">
                  <Avatar src={comment.author.avatar} name={comment.author.name} size="sm" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium text-dash-text">
                          {comment.author.name}
                        </span>
                        <span className="ml-2 text-xs text-dash-muted">
                          {formatRelativeDate(comment.createdAt)}
                        </span>
                      </div>
                      <Button variant="dashOutline" size="sm">
                        <Trash2 className="h-3.5 w-3.5 text-red-500" />
                      </Button>
                    </div>
                    <p className="mt-2 text-sm text-dash-text">{comment.content}</p>
                    <Link
                      href={`/blog/${comment.post.slug}`}
                      className="mt-2 inline-block text-xs text-emerald-600 hover:underline"
                    >
                      on &ldquo;{comment.post.title}&rdquo;
                    </Link>
                    <div className="mt-4 flex gap-2">
                      <Textarea
                        placeholder="Write a reply..."
                        variant="dash"
                        rows={2}
                        className="flex-1 min-h-0"
                      />
                      <Button variant="dash" size="sm" className="self-end">
                        Reply
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <EmptyState
            icon={MessageSquare}
            title="No comments yet"
            description="When readers comment on your posts, they'll appear here."
          />
        )}
      </div>
    </div>
  );
}
