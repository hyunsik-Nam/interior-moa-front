"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Star,
  MapPin,
  Phone,
  ArrowLeft,
  X,
  ChevronLeft,
  ChevronRight,
  FileText,
} from "lucide-react";
import Button from "@/components/common/Button";
import type { Company, Portfolio } from "@/types";

/* ── Mock Data ─────────────────────────────────── */
const MOCK_COMPANY: Company = {
  id: "company-1",
  name: "모던 리빙 스튜디오",
  description:
    "모던하고 세련된 주거 공간을 전문으로 디자인합니다. 10년 이상의 경험과 200건 이상의 시공 실적을 보유한 인테리어 전문 기업입니다. 고객의 라이프스타일에 맞춘 맞춤형 인테리어를 제공합니다.",
  main_image_url: null,
  rating: 4.8,
  tags: ["주거용", "모던", "미니멀"],
};

const MOCK_PORTFOLIOS: Portfolio[] = Array.from({ length: 6 }, (_, i) => ({
  id: `portfolio-${i + 1}`,
  company_id: "company-1",
  title: [
    "30평 아파트 전체 리모델링",
    "신축 빌라 인테리어",
    "원룸 미니멀 시공",
    "복층 주거 인테리어",
    "한남동 주택 리노베이션",
    "강남 오피스텔 인테리어",
  ][i],
  images: [],
  estimated_cost: [3000, 5500, 1200, 4200, 8000, 2800][i],
}));

export default function CompanyDetailPage() {
  const params = useParams();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // In production, fetch by params.id
  const company = MOCK_COMPANY;
  const portfolios = MOCK_PORTFOLIOS;

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      {/* Back */}
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
      >
        <ArrowLeft size={16} />
        업체 목록으로
      </Link>

      {/* Company Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 grid gap-8 lg:grid-cols-2"
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border-color)]">
          {company.main_image_url ? (
            <Image
              src={company.main_image_url}
              alt={company.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-subtle">
              <span className="text-8xl font-bold text-main-3/20">
                {company.name.charAt(0)}
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <div className="mb-4 flex flex-wrap gap-2">
            {company.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-main-2/10 px-3 py-1 text-xs font-medium text-main-2 dark:bg-main-2/20"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mb-3 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {company.name}
          </h1>

          {company.rating && (
            <div className="mb-4 flex items-center gap-2">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={
                      i < Math.floor(company.rating!)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300 dark:text-gray-600"
                    }
                  />
                ))}
              </div>
              <span className="text-lg font-bold text-[var(--text-primary)]">
                {company.rating.toFixed(1)}
              </span>
            </div>
          )}

          <p className="mb-6 leading-relaxed text-[var(--text-muted)]">
            {company.description}
          </p>

          <div className="mb-6 space-y-2 text-sm text-[var(--text-muted)]">
            <div className="flex items-center gap-2">
              <MapPin size={14} />
              <span>서울특별시 강남구</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={14} />
              <span>02-1234-5678</span>
            </div>
          </div>

          <Link href={`/quotes/request?company=${params.id}`}>
            <Button variant="primary" size="lg" icon={<FileText size={18} />}>
              이 업체에 견적 요청하기
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Portfolios */}
      <section>
        <h2 className="mb-6 text-2xl font-bold text-[var(--text-primary)]">
          포트폴리오
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolios.map((portfolio, idx) => (
            <motion.div
              key={portfolio.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="glass-card cursor-pointer overflow-hidden"
              onClick={() => setLightboxIndex(idx)}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <div className="flex h-full w-full items-center justify-center bg-gradient-subtle">
                  <span className="text-4xl font-bold text-main-3/20">
                    {idx + 1}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="mb-1 font-bold text-[var(--text-primary)]">
                  {portfolio.title}
                </h3>
                <p className="text-sm text-main-2">
                  예상{" "}
                  <span className="font-bold">
                    {portfolio.estimated_cost?.toLocaleString()}
                  </span>
                  만원~
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative mx-4 max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-[var(--bg-card)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
              >
                <X size={16} />
              </button>

              {/* Navigation */}
              {lightboxIndex > 0 && (
                <button
                  onClick={() => setLightboxIndex(lightboxIndex - 1)}
                  className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
                >
                  <ChevronLeft size={20} />
                </button>
              )}
              {lightboxIndex < portfolios.length - 1 && (
                <button
                  onClick={() => setLightboxIndex(lightboxIndex + 1)}
                  className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
                >
                  <ChevronRight size={20} />
                </button>
              )}

              {/* Content */}
              <div className="aspect-video bg-gradient-subtle">
                <div className="flex h-full items-center justify-center">
                  <span className="text-6xl font-bold text-main-3/20">
                    {lightboxIndex + 1}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="mb-1 text-xl font-bold text-[var(--text-primary)]">
                  {portfolios[lightboxIndex].title}
                </h3>
                <p className="text-main-2">
                  예상{" "}
                  <span className="font-bold">
                    {portfolios[
                      lightboxIndex
                    ].estimated_cost?.toLocaleString()}
                  </span>
                  만원~
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
