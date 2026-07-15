"use client";

import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-editorial-bg flex flex-col items-center justify-center px-4">
      <div className="text-center">
        <div className="mb-6 inline-flex rounded-full bg-red-500/10 p-4">
          <AlertTriangle className="h-12 w-12 text-red-500" />
        </div>
        <h1 className="text-3xl font-bold text-editorial-text">Something went wrong</h1>
        <p className="mt-4 text-editorial-muted max-w-md">
          An unexpected error occurred. Please try again or return to the homepage.
        </p>
        <div className="mt-8 flex gap-3 justify-center">
          <Button onClick={reset} variant="secondary">
            Try again
          </Button>
          <Link href="/">
            <Button>Back to home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
