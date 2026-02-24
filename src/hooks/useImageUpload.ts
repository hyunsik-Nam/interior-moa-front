"use client";

import { useState, useCallback } from "react";
import { supabase } from "@/lib/supabaseClient";

interface UseImageUploadResult {
  uploadImages: (files: File[]) => Promise<string[]>;
  isUploading: boolean;
  progress: number;
  error: string | null;
}

export function useImageUpload(
  bucketName: string = "quote-images"
): UseImageUploadResult {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const uploadImages = useCallback(
    async (files: File[]): Promise<string[]> => {
      setIsUploading(true);
      setProgress(0);
      setError(null);

      try {
        const uploadPromises = files.map(async (file, index) => {
          const ext = file.name.split(".").pop();
          const fileName = `${Date.now()}-${index}-${Math.random()
            .toString(36)
            .substring(2, 9)}.${ext}`;
          const filePath = `uploads/${fileName}`;

          const { error: uploadError } = await supabase.storage
            .from(bucketName)
            .upload(filePath, file, {
              cacheControl: "3600",
              upsert: false,
            });

          if (uploadError) {
            throw new Error(`Upload failed for ${file.name}: ${uploadError.message}`);
          }

          // Get public URL
          const {
            data: { publicUrl },
          } = supabase.storage.from(bucketName).getPublicUrl(filePath);

          setProgress(((index + 1) / files.length) * 100);

          return publicUrl;
        });

        const urls = await Promise.all(uploadPromises);
        setProgress(100);
        return urls;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "이미지 업로드에 실패했습니다.";
        setError(message);
        throw err;
      } finally {
        setIsUploading(false);
      }
    },
    [bucketName]
  );

  return { uploadImages, isUploading, progress, error };
}
