"use client";

import { siteConfig } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function AdminSettingsPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold text-dash-text">Site Settings</h1>
      <p className="mt-1 text-sm text-dash-muted">General platform configuration</p>

      <Card variant="dash" className="mt-8">
        <CardHeader>
          <h2 className="font-medium text-dash-text">General</h2>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <Input label="Site name" defaultValue={siteConfig.name} variant="dash" />
            <Input label="Tagline" defaultValue={siteConfig.tagline} variant="dash" />
            <Textarea
              label="Site description"
              defaultValue={siteConfig.description}
              variant="dash"
              rows={3}
            />
            <div>
              <label className="block text-sm font-medium text-dash-text mb-2">
                Site Logo
              </label>
              <div className="border-2 border-dashed border-dash-border rounded-lg p-8 text-center hover:border-indigo-500/50 transition-colors cursor-pointer">
                <p className="text-sm text-dash-muted">Click to upload logo</p>
                <p className="text-xs text-dash-muted mt-1">SVG or PNG, max 2MB</p>
              </div>
            </div>
            <div className="flex justify-end">
              <Button variant="dash">Save settings</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
