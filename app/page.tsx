import {
  Bot,
  CopyCheck,
  FileText,
  MessageSquare,
  ShieldCheck,
  UploadCloud,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    title: "Document Upload",
    description: "Secure ingestion with drag & drop and cloud sources.",
    icon: UploadCloud,
  },
  {
    title: "AI Classification",
    description: "Auto-categorize invoices, contracts, policies, and more.",
    icon: ShieldCheck,
  },
  {
    title: "Data Extraction",
    description: "Structured extraction for totals, dates, parties, and fields.",
    icon: FileText,
  },
  {
    title: "Duplicate Detection",
    description: "Similarity-based detection to reduce clutter.",
    icon: CopyCheck,
  },
  {
    title: "Chat with Documents",
    description: "Ask questions and receive contextual answers instantly.",
    icon: MessageSquare,
  },
  {
    title: "AI Summaries",
    description: "Condensed insights for faster reviews and approvals.",
    icon: Bot,
  },
];

const outcomes = [
  { title: "Accuracy", detail: "Reduce manual errors with AI validation." },
  { title: "Speed", detail: "Process batches 10x faster with automation." },
  { title: "Automation", detail: "Trigger workflows on ingestion and review." },
];

const useCases = [
  "Invoice Processing",
  "Contract Digitization",
  "Duplicate Detection",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-sky-50">
      <div className="section-shell">
        <header className="flex items-center justify-between py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">DocuSense AI</p>
              <p className="text-xs text-slate-500">Document Intelligence</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" href="/login">
              Log in
            </Button>
            <Button href="/register">Get Started</Button>
          </div>
        </header>

        <main className="grid gap-12 pb-16 pt-4">
          <section className="grid gap-12 rounded-3xl bg-white/70 p-10 shadow-2xl shadow-sky-100/60 ring-1 ring-slate-100 lg:grid-cols-[1.1fr_1fr]">
            <div className="space-y-6">
              <Badge tone="info">AI-Powered Document Intelligence Platform</Badge>
              <h1 className="text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
                Ingest, classify, extract, deduplicate, and chat with every document.
              </h1>
              <p className="text-lg text-slate-600">
                DocuSense AI streamlines document-heavy workflows with automated ingestion,
                AI classification, structured data extraction, duplicate detection, and a
                conversational interface to ask questions instantly.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button className="px-6" href="/login">
                  Get Started
                </Button>
                <Button variant="outline" className="px-6" href="/dashboard">
                  View Demo
                </Button>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {outcomes.map((item) => (
                  <Card key={item.title} className="shadow-sm">
                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="text-sm text-slate-600">{item.detail}</p>
                  </Card>
                ))}
              </div>
            </div>
            <Card className="grid-accent relative overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-transparent" />
              <div className="relative space-y-6 p-6">
                <p className="text-sm font-semibold text-slate-700">Live Insights</p>
                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-white shadow-sm">
                    <p className="text-xs text-slate-500">Processed</p>
                    <p className="text-2xl font-semibold text-slate-900">7,180</p>
                    <p className="text-xs font-semibold text-emerald-600">+9.1%</p>
                  </Card>
                  <Card className="bg-white shadow-sm">
                    <p className="text-xs text-slate-500">Duplicates Found</p>
                    <p className="text-2xl font-semibold text-slate-900">128</p>
                    <p className="text-xs font-semibold text-amber-600">Review</p>
                  </Card>
                </div>
                <div className="space-y-3 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Chat with documents
                      </p>
                      <p className="text-sm text-slate-600">
                        This invoice total is ₹45,000. Clause 4 discusses termination.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge tone="success">Confident</Badge>
                    <Badge tone="info">Context aware</Badge>
                    <Badge tone="neutral">Audit ready</Badge>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          <section className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-sky-700">Capabilities</p>
                <h2 className="text-2xl font-semibold text-slate-900">What DocuSense AI delivers</h2>
              </div>
              <Badge tone="neutral">Built for modern teams</Badge>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="h-full shadow-sm">
                  <div className="flex items-center gap-3 pb-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
                      <feature.icon className="h-5 w-5" />
                    </div>
                    <p className="text-base font-semibold text-slate-900">{feature.title}</p>
                  </div>
                  <p className="text-sm text-slate-600">{feature.description}</p>
                </Card>
              ))}
            </div>
          </section>

          <section className="grid gap-6 rounded-3xl bg-white/70 p-8 shadow-xl shadow-sky-100/50 ring-1 ring-slate-100 md:grid-cols-3">
            <div className="md:col-span-1">
              <p className="text-sm font-semibold text-sky-700">Use Cases</p>
              <h3 className="text-xl font-semibold text-slate-900">
                Trusted for high-volume document operations
              </h3>
              <p className="text-sm text-slate-600">
                Deploy DocuSense AI for finance, legal, HR, and operations. Optimize
                repeatable document workflows and keep teams aligned.
              </p>
            </div>
            <div className="md:col-span-2 grid gap-4 sm:grid-cols-3">
              {useCases.map((item) => (
                <Card key={item} className="shadow-sm">
                  <p className="text-base font-semibold text-slate-900">{item}</p>
                  <p className="text-sm text-slate-600">
                    Speed up reviews with AI-assisted classification and extraction.
                  </p>
                </Card>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
