"use client";

import { useState, useRef, DragEvent, ChangeEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Upload,
  X,
  ImagePlus,
  Send,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import Button from "@/components/common/Button";
import { useImageUpload } from "@/hooks/useImageUpload";

const SPACE_TYPES = [
  { value: "residential", label: "주거용" },
  { value: "commercial", label: "상업용" },
  { value: "office", label: "오피스" },
  { value: "retail", label: "매장" },
  { value: "other", label: "기타" },
];

interface QuoteFormProps {
  companyId?: string;
}

export default function QuoteForm({ companyId }: QuoteFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { uploadImages, isUploading, progress } = useImageUpload();

  const [formData, setFormData] = useState({
    spaceType: "",
    budget: "",
    details: "",
    companyId: companyId || "",
  });
  const [previewFiles, setPreviewFiles] = useState<
    { file: File; preview: string }[]
  >([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ── File Handling ──
  const addFiles = (files: FileList | File[]) => {
    const newFiles = Array.from(files)
      .filter((f) => f.type.startsWith("image/"))
      .slice(0, 10 - previewFiles.length); // Max 10 images

    const withPreviews = newFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setPreviewFiles((prev) => [...prev, ...withPreviews]);
  };

  const removeFile = (index: number) => {
    setPreviewFiles((prev) => {
      URL.revokeObjectURL(prev[index].preview);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) addFiles(e.dataTransfer.files);
  };

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) addFiles(e.target.files);
    e.target.value = ""; // Reset input
  };

  // ── Submit ──
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.spaceType || !formData.budget) {
      setError("공간 유형과 예산을 입력해 주세요.");
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Upload images
      let imageUrls: string[] = [];
      if (previewFiles.length > 0) {
        imageUrls = await uploadImages(
          previewFiles.map((f) => f.file)
        );
      }

      // 2. Submit to API
      const payload = {
        company_id: formData.companyId || null,
        space_type: formData.spaceType,
        budget: parseInt(formData.budget, 10),
        details: formData.details,
        image_urls: imageUrls,
      };

      // TODO: Replace with apiPost call
      console.log("Quote payload:", payload);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "견적 요청에 실패했습니다. 다시 시도해 주세요."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Success State ──
  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-12 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
        >
          <CheckCircle2 size={64} className="mb-4 text-main-2" />
        </motion.div>
        <h3 className="mb-2 text-2xl font-bold text-[var(--text-primary)]">
          견적 요청이 완료되었습니다!
        </h3>
        <p className="text-[var(--text-muted)]">
          업체에서 확인 후 빠르게 연락드리겠습니다.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Space Type */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
          공간 유형 <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {SPACE_TYPES.map((type) => (
            <button
              key={type.value}
              type="button"
              onClick={() =>
                setFormData((prev) => ({ ...prev, spaceType: type.value }))
              }
              className={`rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                formData.spaceType === type.value
                  ? "border-main-2 bg-main-2/10 text-main-2 shadow-glow"
                  : "border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--border-hover)]"
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div>
        <label
          htmlFor="budget"
          className="mb-2 block text-sm font-semibold text-[var(--text-primary)]"
        >
          예산 (만원) <span className="text-red-500">*</span>
        </label>
        <input
          id="budget"
          type="number"
          placeholder="예: 3000"
          value={formData.budget}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, budget: e.target.value }))
          }
          className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-3 text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-all focus:border-main-2 focus:ring-2 focus:ring-main-2/20"
        />
      </div>

      {/* Details */}
      <div>
        <label
          htmlFor="details"
          className="mb-2 block text-sm font-semibold text-[var(--text-primary)]"
        >
          상세 요청 사항
        </label>
        <textarea
          id="details"
          rows={4}
          placeholder="원하는 인테리어 스타일, 공간 면적, 특별 요청 사항 등을 자유롭게 작성해 주세요."
          value={formData.details}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, details: e.target.value }))
          }
          className="w-full resize-none rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-3 text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-all focus:border-main-2 focus:ring-2 focus:ring-main-2/20"
        />
      </div>

      {/* Image Upload */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
          현장 사진 (최대 10장)
        </label>

        {/* Drop Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-all ${
            isDragging
              ? "border-main-2 bg-main-2/5"
              : "border-[var(--border-color)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-card-hover)]"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
          <Upload
            size={32}
            className="mx-auto mb-3 text-[var(--text-muted)]"
          />
          <p className="text-sm font-medium text-[var(--text-secondary)]">
            클릭하거나 이미지를 드래그하여 업로드
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            JPG, PNG, WEBP (최대 10MB)
          </p>
        </div>

        {/* Preview Grid */}
        <AnimatePresence>
          {previewFiles.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5"
            >
              {previewFiles.map((item, idx) => (
                <motion.div
                  key={item.preview}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-[var(--border-color)]"
                >
                  <Image
                    src={item.preview}
                    alt={`Preview ${idx + 1}`}
                    fill
                    className="object-cover"
                    sizes="120px"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile(idx);
                    }}
                    className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-500/80 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <X size={12} />
                  </button>
                </motion.div>
              ))}

              {/* Add more button */}
              {previewFiles.length < 10 && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex aspect-square items-center justify-center rounded-xl border-2 border-dashed border-[var(--border-color)] text-[var(--text-muted)] transition-colors hover:border-main-2 hover:text-main-2"
                >
                  <ImagePlus size={24} />
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Upload progress */}
      {isUploading && (
        <div className="space-y-2">
          <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-secondary)]">
            <motion.div
              className="h-full rounded-full bg-main-2"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            이미지 업로드 중... {Math.round(progress)}%
          </p>
        </div>
      )}

      {/* Error */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400"
        >
          <AlertCircle size={16} />
          <span>{error}</span>
        </motion.div>
      )}

      {/* Submit */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        isLoading={isSubmitting}
        icon={<Send size={18} />}
        className="w-full"
      >
        견적 요청 보내기
      </Button>
    </form>
  );
}
