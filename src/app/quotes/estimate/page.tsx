"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, TrendingUp, Building2, Loader2 } from "lucide-react";
import type { Estimate } from "@/types";
import { getEstimates } from "@/lib/api/estimates";

export default function EstimatePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [estimates, setEstimates] = useState<Estimate[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchEstimates = useCallback(async (search: string) => {
    setIsLoading(true);
    try {
      const res = await getEstimates({ search, page: 1, size: 20 });
      if (res.success && res.data) {
        setEstimates(res.data.data);
      }
    } catch (error) {
      console.error("Failed to load estimates:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // debounce search
    const timer = setTimeout(() => {
      fetchEstimates(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm, fetchEstimates]);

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
      {isLoading ? (
        <div className="flex min-h-[40vh] items-center justify-center">
          <Loader2 className="animate-spin text-main-2" size={40} />
        </div>
      ) : estimates.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
          <p className="text-xl font-bold text-[var(--text-muted)]">
            검색 결과가 없습니다.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {estimates.map((portfolio, idx) => (
            <motion.div
              key={portfolio.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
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
                  {portfolio.estimated_cost?.toLocaleString() || "별도 문의"}
                </span>
                {portfolio.estimated_cost && (
                  <span className="text-sm text-[var(--text-muted)]">
                    만원~
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
