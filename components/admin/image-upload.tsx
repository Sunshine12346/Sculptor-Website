"use client";

import { useState } from "react";
import { ImagePlus, Trash, Loader2 } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  onRemove: () => void;
}

export function ImageUpload({ value, onChange, onRemove }: ImageUploadProps) {
  const [loading, setLoading] = useState(false);

  const onUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setLoading(true);

      const signRes = await fetch("/api/upload/sign", {
        method: "POST",
        body: JSON.stringify({ folder: "artworks" }),
      });

      const responseJson = await signRes.json();

      // Handle different response structures
      const signData = responseJson.data || responseJson;

      if (!signData.signature || !signData.apiKey || !signData.cloudName) {
        console.error("Missing keys. Got:", signData);
        throw new Error("Server did not provide all required Cloudinary keys.");
      }

      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", signData.apiKey);
      formData.append("timestamp", signData.timestamp.toString());
      formData.append("signature", signData.signature);
      formData.append("folder", signData.folder);

      const cloudinaryUrl = `https://api.cloudinary.com/v1_1/${signData.cloudName}/image/upload`;

      const uploadRes = await fetch(cloudinaryUrl, {
        method: "POST",
        body: formData,
      });

      const uploadData = await uploadRes.json();

      if (uploadData.secure_url) {
        onChange(uploadData.secure_url);
      } else {
        console.error("Cloudinary Error:", uploadData);
      }
    } catch (error) {
      console.error("Upload process failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 w-full flex flex-col items-center justify-center">
      {value ? (
        <div className="relative w-full h-[300px] rounded-md overflow-hidden border">
          <div className="z-10 absolute top-2 right-2">
            <Button
              type="button"
              onClick={onRemove}
              variant="destructive"
              size="icon"
            >
              <Trash className="h-4 w-4" />
            </Button>
          </div>
          <Image
            fill
            className="object-contain bg-secondary/20"
            alt="Upload"
            src={value}
          />
        </div>
      ) : (
        <div className="w-full h-[200px] border-2 border-dashed rounded-md flex flex-col items-center justify-center bg-muted/20 hover:bg-muted/40 transition">
          {loading ? (
            <Loader2 className="h-10 w-10 animate-spin text-muted-foreground" />
          ) : (
            <label className="cursor-pointer flex flex-col items-center w-full h-full justify-center">
              <ImagePlus className="h-10 w-10 text-muted-foreground" />
              <span className="text-sm mt-2 text-muted-foreground">
                Click to upload image
              </span>
              <input
                type="file"
                className="hidden"
                onChange={onUpload}
                accept="image/*"
              />
            </label>
          )}
        </div>
      )}
    </div>
  );
}
