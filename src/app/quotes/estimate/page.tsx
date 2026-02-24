"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, TrendingUp, Building2 } from "lucide-react";
import type { Portfolio, Company } from "@/types";

/* ── Mock Data ─────────────────────────────────────── */
const MOCK_PORTFOLIOS: (Portfolio & { company: Pick<Company, "id" | "name"> })[] =
  Array.from({ length: 9 }, (_, i) => ({
    id: `portfolio-${i + 1}`,
    company_id: `company-${(i % 6) + 1}`,
    title: [
      "30평 아파트 전체 리모델링",
      "카페 인테리어 시공",
      "원룸 미니멀 리모델링",
      "사무실 오픈 플로어 시공",
      "한옥 스타일 주택 인테리어",
      "복층 스튜디오 인테리어",
      "50평 주거 전체 시공",
      "베이커리 매장 인테리어",
      "소형 오피스 리모델링",
    ][i],
    images: [],
    estimated_cost: [3000, 5000, 1500, 4000, 8000, 3500, 7000, 4500, 2000][i],
    company: {
      id: `company-${(i % 6) + 1}`,
      name: [
        "모던 리빙 스튜디오",
        "그린하우스 인테리어",
        "미니멀 스페이스",
        "코지 홈 디자인",
        "아틀리에 인테리어",
        "네이처 리빙",
      ][(i % 6)],
    },
  }));

export default function EstimatePage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = MOCK_PORTFOLIOS.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.company.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="mb-3 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          예상 견적 조회
        </h1>
        <p className="text-lg text-[var(--text-muted)]">
          다양한 시공 사례와 예상 비용을 확인해 보세요.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-8">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
        />
        <input
          type="text"
          placeholder="프로젝트 또는 업체명으로 검색..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] py-3 pl-11 pr-4 text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-all focus:border-main-2 focus:ring-2 focus:ring-main-2/20"
        />
      </div>

      {/* Estimate Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((portfolio, idx) => (
          <motion.div
            key={portfolio.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05, duration: 0.4 }}
            className="glass-card overflow-hidden p-5"
          >
            <div className="mb-3 flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <Building2 size={14} />
              <span>{portfolio.company.name}</span>
            </div>
            <h3 className="mb-3 text-base font-bold text-[var(--text-primary)]">
              {portfolio.title}
            </h3>
            <div className="flex items-baseline gap-1">
              <TrendingUp size={14} className="text-main-2" />
              <span className="text-2xl font-extrabold text-main-2">
                {portfolio.estimated_cost?.toLocaleString()}
              </span>
              <span className="text-sm text-[var(--text-muted)]">만원~</span>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-20 text-center text-[var(--text-muted)]">
          검색 결과가 없습니다.
        </div>
      )}
    </div>
  );
}
