"use client";

import { PenLine } from "lucide-react";
import { currentUser } from "@/lib/mock-data";
import { StatusBadge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function BecomeAuthorPage() {
  const status = currentUser.authorRequestStatus || "not_requested";

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold text-dash-text">Become an Author</h1>
      <p className="mt-1 text-sm text-dash-muted">
        Request access to publish your own articles on Inkwell
      </p>

      <Card variant="dash" className="mt-8">
        <CardHeader>
          <div className="flex items-center justify-between">
            <h2 className="font-medium text-dash-text">Request Status</h2>
            <StatusBadge status={status} />
          </div>
        </CardHeader>
        <CardContent>
          {status === "not_requested" && (
            <>
              <p className="text-sm text-dash-muted mb-4">
                Share why you&apos;d like to write for Inkwell. Our team reviews requests
                and typically responds within 3–5 business days.
              </p>
              <Textarea
                label="Why do you want to become an author?"
                placeholder="Tell us about your writing experience and topics you'd like to cover..."
                variant="dash"
                rows={5}
              />
              <Button variant="dash" className="mt-4">
                <PenLine className="h-4 w-4" />
                Submit request
              </Button>
            </>
          )}
          {status === "pending" && (
            <p className="text-sm text-dash-muted">
              Your request is being reviewed. We&apos;ll notify you by email once a decision
              has been made.
            </p>
          )}
          {status === "approved" && (
            <p className="text-sm text-dash-muted">
              Congratulations! You now have author access.{" "}
              <a href="/author" className="text-emerald-600 hover:underline font-medium">
                Go to your author dashboard
              </a>
            </p>
          )}
          {status === "rejected" && (
            <p className="text-sm text-dash-muted">
              Your request was not approved at this time. You may submit a new request
              after 30 days.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
