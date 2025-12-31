import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const toggles = [
  { title: "Email notifications", description: "Get updates about processing events." },
  { title: "Duplicate alerts", description: "Notify when similar documents arrive." },
  { title: "Chat summaries", description: "Daily digest of AI chat insights." },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-sky-700">Settings</p>
          <h1 className="text-2xl font-semibold text-slate-900">
            Profile and integrations
          </h1>
          <p className="text-sm text-slate-600">
            UI for profile, connected sources, and notification toggles.
          </p>
        </div>
        <Badge tone="neutral">Static UI</Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-slate-900">Profile</p>
            <p className="text-xs text-slate-500">Update your workspace identity.</p>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-slate-700">Name</label>
              <Input placeholder="Avery Patel" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Email</label>
              <Input placeholder="you@company.com" />
            </div>
            <Button className="w-full sm:w-auto">Save changes</Button>
          </div>
        </Card>

        <Card className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-slate-900">Connected sources</p>
            <p className="text-xs text-slate-500">
              Cloud drives and inboxes shown for design only.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {["Google Drive", "OneDrive", "Dropbox", "SharePoint"].map((source) => (
              <div
                key={source}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3"
              >
                <p className="text-sm font-semibold text-slate-900">{source}</p>
                <p className="text-xs text-slate-600">Status: Connected</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="space-y-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">Notifications</p>
          <p className="text-xs text-slate-500">
            Toggles are non-functional and represent UI only.
          </p>
        </div>
        <div className="space-y-3">
          {toggles.map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                <p className="text-xs text-slate-600">{item.description}</p>
              </div>
              <span className="relative inline-flex h-6 w-11 cursor-pointer items-center rounded-full bg-sky-500 shadow-inner">
                <span className="absolute left-1 h-4 w-4 rounded-full bg-white shadow" />
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

