"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Sparkles, Star, TrendingUp, Shield } from "lucide-react";
import Link from "next/link";

import CompanyFilter from "@/components/features/company/CompanyFilter";
import InfiniteList from "@/components/features/company/InfiniteList";
import type { Company } from "@/types";

/* ── Unsplash interior images ───────────────────────── */
const IMAGES = [
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
  "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
];

const HERO_BG =
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80";

/* ── Mock data (replace with API calls) ──────────────── */
const MOCK_COMPANIES: Company[] = Array.from({ length: 24 }, (_, i) => ({
  id: `company-${i + 1}`,
  name: [
    "모던 리빙 스튜디오",
    "그린하우스 인테리어",
    "미니멀 스페이스",
    "코지 홈 디자인",
    "아틀리에 인테리어",
    "네이처 리빙",
    "스칸디 하우스",
    "어반 스타일 랩",
    "클래식 홈 컴퍼니",
    "이지 리모델링",
    "한옥의 정원",
    "프리미어 디자인",
  ][i % 12],
  description: [
    "모던하고 세련된 주거 공간을 전문으로 디자인합니다. 고객의 라이프스타일에 맞춘 맞춤형 인테리어를 제공합니다.",
    "자연 친화적 소재와 그린 디자인으로 건강한 공간을 만들어 드립니다.",
    "불필요한 것을 덜어내고 본질에 집중하는 미니멀리즘 인테리어의 정수.",
    "따뜻하고 아늑한 공간을 만드는 것이 우리의 목표입니다.",
    "예술적 감각과 실용성을 겸비한 프리미엄 인테리어 서비스.",
    "자연의 색감과 질감을 공간에 담아 편안함을 선사합니다.",
    "북유럽 감성을 기반으로 한 심플하고 기능적인 인테리어.",
    "도시적 감각의 세련된 공간 디자인을 제공합니다.",
    "전통미와 현대적 감성의 조화, 클래식 인테리어.",
    "합리적인 가격으로 최상의 리모델링 서비스를 제공합니다.",
    "한옥의 아름다움을 현대적으로 재해석합니다.",
    "100% 맞춤 설계로 고객의 꿈의 공간을 실현합니다.",
  ][i % 12],
  main_image_url: IMAGES[i % 12],
  rating: Number((3.5 + Math.random() * 1.5).toFixed(1)),
  tags: [
    ["주거용", "모던"],
    ["주거용", "미니멀"],
    ["상업용", "모던"],
    ["주거용", "스칸디나비안"],
    ["상업용", "클래식"],
    ["주거용", "빈티지"],
    ["오피스", "모던"],
    ["주거용", "한옥"],
    ["상업용", "미니멀"],
    ["주거용", "클래식"],
    ["한옥", "빈티지"],
    ["오피스", "스칸디나비안"],
  ][i % 12],
}));

const PAGE_SIZE = 6;

/* ── Hero Section ────────────────────────────────────── */
const heroVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const lineVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function HeroSection() {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={HERO_BG}
          alt="Beautiful interior"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Animated gradient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-20 top-20 h-[400px] w-[400px] rounded-full bg-emerald-500/15 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 left-10 h-[350px] w-[350px] rounded-full bg-amber-500/10 blur-[100px]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <motion.div
          variants={heroVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          <motion.div
            variants={lineVariants}
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md border border-white/20"
          >
            <Sparkles size={14} className="text-amber-400" />
            <span>인테리어의 모든 것, 한 곳에서</span>
          </motion.div>

          <motion.h1
            variants={lineVariants}
            className="mb-6 text-5xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            당신의 공간을
            <br />
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-200 bg-clip-text text-transparent">
              더 가치 있게
            </span>
          </motion.h1>

          <motion.p
            variants={lineVariants}
            className="mb-10 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl"
          >
            수백 개의 인테리어 업체를 비교하고, 무료 견적을 받아보세요.
            경쟁력 있는 가격과 검증된 전문가가 기다리고 있습니다.
          </motion.p>

          <motion.div
            variants={lineVariants}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/quotes/request"
              className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/30 hover:-translate-y-0.5"
            >
              무료 견적 받기
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/#companies"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/30 px-8 py-4 text-base font-bold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/50"
            >
              업체 둘러보기
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={lineVariants}
            className="mt-16 grid grid-cols-3 gap-8 border-t border-white/15 pt-8"
          >
            {[
              { value: "500+", label: "등록 업체", icon: Shield },
              { value: "12,000+", label: "완료 프로젝트", icon: TrendingUp },
              { value: "4.8", label: "평균 만족도", icon: Star },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md">
                    <Icon size={18} className="text-emerald-300" />
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-white sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-sm text-white/50">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Main Page ───────────────────────────────────────── */
export default function HomePage() {
  const [companies, setCompanies] = useState<Company[]>(
    MOCK_COMPANIES.slice(0, PAGE_SIZE)
  );
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const filteredAll =
    selectedTags.length === 0
      ? MOCK_COMPANIES
      : MOCK_COMPANIES.filter((c) =>
          selectedTags.some((t) => c.tags.includes(t))
        );

  const hasMore = companies.length < filteredAll.length;

  const handleLoadMore = useCallback(() => {
    if (isLoading) return;
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      const nextPage = page + 1;
      const nextItems = filteredAll.slice(0, nextPage * PAGE_SIZE);
      setCompanies(nextItems);
      setPage(nextPage);
      setIsLoading(false);
    }, 600);
  }, [isLoading, page, filteredAll]);

  const handleTagToggle = (tag: string) => {
    if (tag === "전체") {
      setSelectedTags([]);
    } else {
      setSelectedTags((prev) =>
        prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
      );
    }
    setPage(1);
    // Reset list on filter change
    const newFiltered =
      tag === "전체"
        ? MOCK_COMPANIES
        : (() => {
            const newTags = selectedTags.includes(tag)
              ? selectedTags.filter((t) => t !== tag)
              : [...selectedTags, tag];
            return newTags.length === 0
              ? MOCK_COMPANIES
              : MOCK_COMPANIES.filter((c) =>
                  newTags.some((t) => c.tags.includes(t))
                );
          })();
    setCompanies(newFiltered.slice(0, PAGE_SIZE));
  };

  const handleClearFilter = () => {
    setSelectedTags([]);
    setPage(1);
    setCompanies(MOCK_COMPANIES.slice(0, PAGE_SIZE));
  };

  return (
    <>
      <HeroSection />

      {/* Company List Section */}
      <section id="companies" className="mx-auto max-w-7xl px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h2 className="mb-2 text-3xl font-extrabold text-[var(--text-primary)] sm:text-4xl">
            인테리어 업체 둘러보기
          </h2>
          <p className="text-lg text-[var(--text-muted)]">
            검증된 전문 업체들을 한눈에 비교해 보세요
          </p>
        </motion.div>

        <CompanyFilter
          selectedTags={selectedTags}
          onTagToggle={handleTagToggle}
          onClear={handleClearFilter}
        />

        <InfiniteList
          companies={companies}
          isLoading={isLoading}
          hasMore={hasMore}
          onLoadMore={handleLoadMore}
        />
      </section>
    </>
  );
}
