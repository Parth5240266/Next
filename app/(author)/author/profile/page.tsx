"use client";

import { users } from "@/lib/mock-data";
import { Avatar } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const author = users[1];

export default function AuthorProfilePage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold text-dash-text">Author Profile</h1>
      <p className="mt-1 text-sm text-dash-muted">Your public author profile settings</p>

      <Card variant="dash" className="mt-8">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar src={author.avatar} name={author.name} size="lg" />
            <Button variant="dashOutline" size="sm">
              Upload avatar
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <Input label="Display name" defaultValue={author.name} variant="dash" />
            <Textarea label="Bio" defaultValue={author.bio} variant="dash" rows={4} />
            <Input
              label="Twitter"
              defaultValue={author.socialLinks?.twitter}
              variant="dash"
              placeholder="@username"
            />
            <Input
              label="Website"
              defaultValue={author.socialLinks?.website}
              variant="dash"
              placeholder="https://yoursite.com"
            />
            <Input
              label="GitHub"
              defaultValue={author.socialLinks?.github}
              variant="dash"
              placeholder="username"
            />
            <div className="flex justify-end">
              <Button variant="dash">Save profile</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
