"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function ReaderSettingsPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold text-dash-text">Account Settings</h1>
      <p className="mt-1 text-sm text-dash-muted">Manage your account preferences</p>

      <Card variant="dash" className="mt-8">
        <CardHeader>
          <h2 className="font-medium text-dash-text">Change Password</h2>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <Input label="Current password" type="password" variant="dash" />
            <Input label="New password" type="password" variant="dash" />
            <Input label="Confirm new password" type="password" variant="dash" />
            <Button variant="dash">Update password</Button>
          </form>
        </CardContent>
      </Card>

      <Card variant="dash" className="mt-6">
        <CardHeader>
          <h2 className="font-medium text-dash-text">Notification Preferences</h2>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: "Email me when someone replies to my comment", id: "reply" },
            { label: "Weekly digest of top articles", id: "digest" },
            { label: "New posts from authors I follow", id: "follow" },
          ].map((pref) => (
            <label key={pref.id} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 rounded border-dash-border text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm text-dash-text">{pref.label}</span>
            </label>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
