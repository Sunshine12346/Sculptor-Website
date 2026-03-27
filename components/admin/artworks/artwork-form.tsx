"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { artworkSchema } from "@/lib/validators/artwork.schema";
import { ImageUpload } from "@/components/admin/image-upload";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";

export function ArtworkForm({ initialData }: { initialData?: any }) {
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(artworkSchema),
    defaultValues: initialData
      ? {
          ...initialData,
          imageUrl: initialData.images?.[0] || "",
          year: initialData.year.toString(),
        }
      : {
          title: "",
          slug: "",
          year: new Date().getFullYear().toString(),
          category: "",
          material: "",
          imageUrl: "",
          featured: false,
          description: "",
        },
  });

  // AUTO-GENERATE SLUG
  const title = form.watch("title");
  useEffect(() => {
    if (!initialData && title) {
      const slug = title
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "") // Remove special chars
        .replace(/[\s_-]+/g, "-") // Replace spaces/underscores with -
        .replace(/^-+|-+$/g, ""); // Trim leading/trailing -
      form.setValue("slug", slug, { shouldValidate: true });
    }
  }, [title, form, initialData]);

  const onSubmit = async (values: any) => {
    try {
      const method = initialData ? "PUT" : "POST";
      const url = initialData
        ? `/api/artworks/${initialData.id}`
        : "/api/artworks";

      // 1. MANUALLY CONSTRUCT THE PAYLOAD TO GUARANTEE FIELDS
      const payload = {
        title: values.title,
        slug: values.slug || title.toLowerCase().replace(/ /g, "-"), // Fallback
        year: parseInt(values.year.toString()),
        category: values.category,
        material: values.material,
        description: values.description || "",
        images: [values.imageUrl], // Ensure it's an array
        featured: !!values.featured,
      };

      console.log("SENDING TO API:", payload); // Check your browser console!

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast.success("Artwork saved successfully");
        router.push("/admin/artworks");
        router.refresh();
      } else {
        const errorText = await res.text();
        console.error("API Error Response:", errorText);
        toast.error("Database rejected the data. Check terminal.");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      toast.error("Failed to send data to server.");
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 max-w-2xl pb-20"
      >
        {/* IMAGE */}
        <FormField
          control={form.control}
          name="imageUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Artwork Image</FormLabel>
              <FormControl>
                <ImageUpload
                  value={field.value}
                  onChange={field.onChange}
                  onRemove={() => field.onChange("")}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* TITLE & SLUG */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Marble Torso" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="slug"
            render={({ field }) => (
              <FormItem>
                <FormLabel>URL Slug</FormLabel>
                <FormControl>
                  <Input placeholder="marble-torso" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* MATERIAL, CATEGORY, YEAR */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="material"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Material</FormLabel>
                <FormControl>
                  <Input placeholder="Bronze" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <FormControl>
                  <Input placeholder="Sculpture" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="year"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Year</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* DESCRIPTION */}
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea rows={4} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* FEATURED */}
        <FormField
          control={form.control}
          name="featured"
          render={({ field }) => (
            <FormItem className="flex items-center space-x-2 border p-4 rounded-md">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <FormLabel>Featured on Homepage</FormLabel>
            </FormItem>
          )}
        />

        <div className="flex gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/admin/artworks")}
          >
            Cancel
          </Button>
          <Button type="submit">Save Artwork</Button>
        </div>
      </form>
    </Form>
  );
}
