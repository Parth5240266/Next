import Link from "next/link";
import { Bookmark } from "lucide-react";
import { getBookmarkedPosts } from "@/lib/mock-data";
import { PostGrid } from "@/components/blog/post-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

export default function BookmarksPage() {
  const bookmarks = getBookmarkedPosts();

  return (
    <div>
      <h1 className="text-2xl font-semibold text-dash-text">My Bookmarks</h1>
      <p className="mt-1 text-sm text-dash-muted">Articles you&apos;ve saved for later</p>

      <div className="mt-8">
        {bookmarks.length > 0 ? (
          <PostGrid posts={bookmarks} />
        ) : (
          <EmptyState
            icon={Bookmark}
            title="No bookmarks yet"
            description="Save articles you want to read later by clicking the bookmark icon on any post."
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
