"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SettingsForm({ initialSettings }: { initialSettings: any }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Helper to get value from settings array by key
  const getValue = (key: string) =>
    initialSettings.find((s: any) => s.key === key)?.value || "";

  const [formData, setFormData] = useState({
    site_name: getValue("site_name"),
    artist_name: getValue("artist_name"),
    contact_email: getValue("contact_email"),
    instagram_url: getValue("instagram_url"),
    footer_text: getValue("footer_text"),
  });

  const onSave = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: formData }),
      });
      if (res.ok) {
        toast.success("Settings updated");
        router.refresh();
      }
    } catch (e) {
      toast.error("Error saving settings");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>General Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Site Name (SEO Title)</Label>
            <Input
              value={formData.site_name}
              onChange={(e) =>
                setFormData({ ...formData, site_name: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Artist Display Name</Label>
            <Input
              value={formData.artist_name}
              onChange={(e) =>
                setFormData({ ...formData, artist_name: e.target.value })
              }
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Contact & Socials</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Contact Email</Label>
            <Input
              type="email"
              value={formData.contact_email}
              onChange={(e) =>
                setFormData({ ...formData, contact_email: e.target.value })
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Instagram URL</Label>
            <Input
              value={formData.instagram_url}
              onChange={(e) =>
                setFormData({ ...formData, instagram_url: e.target.value })
              }
            />
          </div>
        </CardContent>
      </Card>

      <Button onClick={onSave} disabled={loading} className="w-full">
        {loading ? "Saving..." : "Save Global Settings"}
      </Button>
    </div>
  );
}
