import { Paperclip, Send } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { chatDocuments, chatMessages } from "@/lib/mock-data";

export default function ChatPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-sky-700">Chat with Documents</p>
          <h1 className="text-2xl font-semibold text-slate-900">
            Ask contextual questions across your corpus
          </h1>
          <p className="text-sm text-slate-600">
            UI-only chat layout with mock AI responses and document selector.
          </p>
        </div>
        <Badge tone="info">Context aware</Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Card className="space-y-3">
          <p className="text-sm font-semibold text-slate-900">Documents</p>
          <div className="space-y-2">
            {chatDocuments.map((doc) => (
              <div
                key={doc.name}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3"
              >
                <p className="text-sm font-semibold text-slate-900">{doc.name}</p>
                <p className="text-xs text-slate-600">{doc.type}</p>
                <Badge tone={doc.status === "Processed" ? "success" : "warning"}>
                  {doc.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="flex h-[600px] flex-col">
          <div className="flex items-center justify-between pb-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">Conversation</p>
              <p className="text-xs text-slate-500">
                Messages below are static for the demo.
              </p>
            </div>
            <Badge tone="neutral">AI responses mocked</Badge>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto rounded-xl bg-slate-50 p-4">
            {chatMessages.map((message, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-lg bg-white p-3 shadow-sm"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-sky-700">
                  <message.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {message.role === "ai" ? "AI" : "You"}
                  </p>
                  <p className="text-sm text-slate-800">{message.content}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-end gap-3">
            <Textarea rows={3} placeholder="Ask about totals, clauses, or entities..." />
            <div className="flex flex-col gap-2">
              <Button variant="outline" className="h-10 w-10 p-0">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Button className="h-10 w-10 p-0">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

