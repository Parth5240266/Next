import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-editorial-bg flex flex-col items-center justify-center px-4">
      <div className="text-center">
        <div className="mb-6 inline-flex rounded-full bg-editorial-border/50 p-4">
          <FileQuestion className="h-12 w-12 text-editorial-muted" />
        </div>
        <h1 className="text-6xl font-bold text-editorial-text">404</h1>
        <p className="mt-4 text-xl text-editorial-muted">Page not found</p>
        <p className="mt-2 text-sm text-editorial-muted max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="mt-8 inline-block">
          <Button>Back to home</Button>
        </Link>
      </div>
    </div>
  );
}
