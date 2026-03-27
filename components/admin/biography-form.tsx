"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash, Save } from "lucide-react";

export function BiographyForm({ initialSections }: { initialSections: any[] }) {
  const [sections, setSections] = useState(initialSections || []);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const addSection = () => {
    setSections([
      ...sections,
      { title: "", content: "", order: sections.length },
    ]);
  };

  const removeSection = (index: number) => {
    const newSections = [...sections];
    newSections.splice(index, 1);
    setSections(newSections);
  };

  const updateSection = (index: number, field: string, value: any) => {
    const newSections = [...sections];
    newSections[index] = { ...newSections[index], [field]: value };
    setSections(newSections);
  };

  const onSave = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/biography", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sections }),
      });

      if (!res.ok) throw new Error();

      toast.success("Biography updated");
      router.refresh();
    } catch (error) {
      toast.error("Failed to save biography");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {sections.map((section, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium">
              Section #{index + 1}
            </CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => removeSection(index)}
            >
              <Trash className="h-4 w-4 text-destructive" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Section Title</label>
              <Input
                value={section.title}
                onChange={(e) => updateSection(index, "title", e.target.value)}
                placeholder="e.g., Artist Statement"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Content</label>
              <Textarea
                value={section.content}
                onChange={(e) =>
                  updateSection(index, "content", e.target.value)
                }
                rows={6}
              />
            </div>
          </CardContent>
        </Card>
      ))}

      <div className="flex items-center justify-between pt-4">
        <Button variant="outline" onClick={addSection}>
          <Plus className="h-4 w-4 mr-2" /> Add Section
        </Button>
        <Button onClick={onSave} disabled={loading}>
          <Save className="h-4 w-4 mr-2" />{" "}
          {loading ? "Saving..." : "Save All Sections"}
        </Button>
      </div>
    </div>
  );
}
