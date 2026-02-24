"use client";

import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import CompanyCard from "./CompanyCard";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import type { Company } from "@/types";

interface InfiniteListProps {
  companies: Company[];
  isLoading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
}

export default function InfiniteList({
  companies,
  isLoading,
  hasMore,
  onLoadMore,
}: InfiniteListProps) {
  const { sentinelRef } = useInfiniteScroll(() => {
    if (!isLoading && hasMore) {
      onLoadMore();
    }
  });

  if (companies.length === 0 && !isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="mb-4 text-6xl">🏠</div>
        <h3 className="mb-2 text-lg font-semibold text-[var(--text-primary)]">
          검색 결과가 없습니다
        </h3>
        <p className="text-sm text-[var(--text-muted)]">
          다른 필터를 선택해 보세요
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Grid */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
        {companies.map((company, idx) => (
          <CompanyCard key={company.id} company={company} index={idx % 6} />
        ))}
      </div>

      {/* Sentinel */}
      <div ref={sentinelRef} className="h-4" />

      {/* Loading */}
      {isLoading && <LoadingSpinner label="더 불러오는 중..." />}

      {/* End of list */}
      {!hasMore && companies.length > 0 && (
        <p className="py-8 text-center text-sm text-[var(--text-muted)]">
          모든 업체를 불러왔습니다 ✨
        </p>
      )}
    </div>
  );
}
