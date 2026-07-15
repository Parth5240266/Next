"use client";

import { useState } from "react";
import {
  Bold,
  Italic,
  Heading2,
  List,
  Quote,
  ImageIcon,
  Code,
  Link2,
  Eye,
  Save,
  Send,
} from "lucide-react";
import { categories, tags } from "@/lib/mock-data";
import { slugify } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const toolbarItems = [
  { icon: Bold, label: "Bold" },
  { icon: Italic, label: "Italic" },
  { icon: Heading2, label: "Heading" },
  { icon: List, label: "List" },
  { icon: Quote, label: "Quote" },
  { icon: ImageIcon, label: "Image" },
  { icon: Code, label: "Code" },
  { icon: Link2, label: "Link" },
];

export function PostEditor({
  mode = "create",
  initialTitle = "",
  initialSlug = "",
}: {
  mode?: "create" | "edit";
  initialTitle?: string;
  initialSlug?: string;
}) {
  const [title, setTitle] = useState(initialTitle);
  const [slug, setSlug] = useState(initialSlug);
  const [preview, setPreview] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!slug || slug === slugify(title)) {
      setSlug(slugify(value));
    }
  };

  const toggleTag = (tagId: string) => {
    setSelectedTags((prev) =>
      prev.includes(tagId) ? prev.filter((t) => t !== tagId) : [...prev, tagId]
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-dash-text">
            {mode === "edit" ? "Edit Post" : "New Post"}
          </h1>
          <p className="mt-1 text-sm text-dash-muted">
            {mode === "edit" ? "Update your article" : "Create and publish a new article"}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="dashOutline" size="sm" onClick={() => setPreview(!preview)}>
            <Eye className="h-4 w-4" />
            {preview ? "Edit" : "Preview"}
          </Button>
          <Button variant="dashOutline" size="sm">
            <Save className="h-4 w-4" />
            Save Draft
          </Button>
          <Button variant="dash" size="sm">
            <Send className="h-4 w-4" />
            Publish
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Input
            label="Title"
            placeholder="Enter post title..."
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            variant="dash"
            className="text-lg font-medium"
          />
          <Input
            label="Slug"
            placeholder="post-url-slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            variant="dash"
          />

          <Card variant="dash">
            <div className="flex items-center gap-1 border-b border-dash-border px-3 py-2 overflow-x-auto">
              {toolbarItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="p-2 rounded-md text-dash-muted hover:text-dash-text hover:bg-dash-bg transition-colors"
                  title={item.label}
                >
                  <item.icon className="h-4 w-4" />
                </button>
              ))}
            </div>
            <CardContent className="p-0">
              {preview ? (
                <div className="prose-editorial p-6 min-h-[400px]">
                  <h1>{title || "Untitled Post"}</h1>
                  <p>Start writing your article content here...</p>
                </div>
              ) : (
                <textarea
                  placeholder="Start writing your article..."
                  className="w-full min-h-[400px] p-6 bg-transparent text-dash-text placeholder:text-dash-muted resize-none focus:outline-none text-base leading-relaxed"
                />
              )}
            </CardContent>
          </Card>

          <Textarea
            label="Excerpt"
            placeholder="Brief summary for post cards and SEO..."
            variant="dash"
            rows={3}
          />
        </div>

        <div className="space-y-6">
          <Card variant="dash">
            <CardContent>
              <label className="block text-sm font-medium text-dash-text mb-2">
                Cover Image
              </label>
              <div className="border-2 border-dashed border-dash-border rounded-lg p-8 text-center hover:border-emerald-500/50 transition-colors cursor-pointer">
                <ImageIcon className="h-8 w-8 text-dash-muted mx-auto mb-2" />
                <p className="text-sm text-dash-muted">Click to upload or drag & drop</p>
                <p className="text-xs text-dash-muted mt-1">PNG, JPG up to 5MB</p>
              </div>
            </CardContent>
          </Card>

          <Card variant="dash">
            <CardContent>
              <label className="block text-sm font-medium text-dash-text mb-2">Category</label>
              <select className="w-full rounded-lg border border-dash-border bg-dash-surface px-3 py-2 text-sm text-dash-text">
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </CardContent>
          </Card>

          <Card variant="dash">
            <CardContent>
              <label className="block text-sm font-medium text-dash-text mb-2">Tags</label>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => toggleTag(tag.id)}
                    className="focus:outline-none"
                  >
                    <Badge
                      variant={selectedTags.includes(tag.id) ? "success" : "default"}
                      className="cursor-pointer"
                    >
                      {tag.name}
                    </Badge>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
