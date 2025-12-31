import { CloudUpload, UploadCloud } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { uploadSources } from "@/lib/mock-data";

export default function UploadPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-sky-700">Upload</p>
          <h1 className="text-2xl font-semibold text-slate-900">
            Drag & drop or connect your sources
          </h1>
          <p className="text-sm text-slate-600">
            UI-only flow showing supported sources and mock progress feedback.
          </p>
        </div>
        <Badge tone="neutral">No backend wired</Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
              <UploadCloud className="h-6 w-6" />
            </div>
            <p className="text-lg font-semibold text-slate-900">
              Drag & drop files here
            </p>
            <p className="text-sm text-slate-600">
              Upload PDFs, DOCX, or images. Processing is mocked for this UI.
            </p>
            <div className="mt-4 flex justify-center gap-3">
              <Button>Browse Files</Button>
              <Button variant="outline">Select Folder</Button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-900">Upload Progress</p>
              <Badge tone="info">Mock feedback</Badge>
            </div>
            <div className="space-y-3">
              {["Invoice_Jan_24.pdf", "MSA_Acme_v3.docx", "Policy_2024.pdf"].map(
                (file, idx) => (
                  <div
                    key={file}
                    className="rounded-xl border border-slate-200 p-3"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-slate-900">{file}</p>
                      <p className="text-xs text-slate-500">
                        {idx === 0 ? "Processing" : "Queued"}
                      </p>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-sky-500"
                        style={{ width: `${idx === 0 ? 68 : 24}%` }}
                      />
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center gap-2">
            <CloudUpload className="h-5 w-5 text-sky-600" />
            <div>
              <p className="text-sm font-semibold text-slate-900">Supported sources</p>
              <p className="text-xs text-slate-500">
                Connect cloud drives and inboxes (UI only).
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {uploadSources.map((source) => (
              <div
                key={source.title}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3"
              >
                <div className="flex items-center gap-2">
                  <source.icon className="h-4 w-4 text-sky-600" />
                  <p className="text-sm font-semibold text-slate-900">
                    {source.title}
                  </p>
                </div>
                <p className="text-xs text-slate-600">{source.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

