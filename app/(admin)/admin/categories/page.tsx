"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, GripVertical } from "lucide-react";
import { categories, tags } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function AdminCategoriesPage() {
  const [newCategory, setNewCategory] = useState("");
  const [newTag, setNewTag] = useState("");

  return (
    <div>
      <h1 className="text-2xl font-semibold text-dash-text">Categories & Tags</h1>
      <p className="mt-1 text-sm text-dash-muted">Organize content with categories and tags</p>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="dash">
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="font-medium text-dash-text">Categories</h2>
              <span className="text-xs text-dash-muted">Drag to reorder</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center gap-3 rounded-lg border border-dash-border px-3 py-2.5"
              >
                <GripVertical className="h-4 w-4 text-dash-muted cursor-grab" />
                <span className="flex-1 text-sm font-medium text-dash-text">{cat.name}</span>
                <span className="text-xs text-dash-muted">{cat.postCount} posts</span>
                <button className="text-dash-muted hover:text-dash-text">
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button className="text-dash-muted hover:text-red-500">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
            <div className="flex gap-2 pt-2">
              <Input
                placeholder="New category name..."
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                variant="dash"
                className="flex-1"
              />
              <Button variant="dash" size="sm">
                <Plus className="h-4 w-4" />
                Add
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card variant="dash">
          <CardHeader>
            <h2 className="font-medium text-dash-text">Tags</h2>
          </CardHeader>
          <CardContent className="space-y-2">
            {tags.map((tag) => (
              <div
                key={tag.id}
                className="flex items-center gap-3 rounded-lg border border-dash-border px-3 py-2.5"
              >
                <span className="flex-1 text-sm font-medium text-dash-text">#{tag.name}</span>
                <span className="text-xs text-dash-muted">{tag.postCount} posts</span>
                <button className="text-dash-muted hover:text-dash-text">
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button className="text-dash-muted hover:text-red-500">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
            <div className="flex gap-2 pt-2">
              <Input
                placeholder="New tag name..."
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                variant="dash"
                className="flex-1"
              />
              <Button variant="dash" size="sm">
                <Plus className="h-4 w-4" />
                Add
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
