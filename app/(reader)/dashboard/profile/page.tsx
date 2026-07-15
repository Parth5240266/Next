"use client";

import { currentUser } from "@/lib/mock-data";
import { Avatar } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function ReaderProfilePage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold text-dash-text">Profile</h1>
      <p className="mt-1 text-sm text-dash-muted">Manage your public profile information</p>

      <Card variant="dash" className="mt-8">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar src={currentUser.avatar} name={currentUser.name} size="lg" />
            <Button variant="dashOutline" size="sm">
              Change avatar
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <Input
              label="Display name"
              defaultValue={currentUser.name}
              variant="dash"
            />
            <Input label="Email" defaultValue={currentUser.email} variant="dash" disabled />
            <Textarea
              label="Bio"
              defaultValue={currentUser.bio}
              variant="dash"
              rows={4}
            />
            <div className="flex justify-end">
              <Button variant="dash">Save changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
