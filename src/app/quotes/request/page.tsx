import { Suspense } from "react";
import QuoteForm from "@/components/features/quote/QuoteForm";
import LoadingSpinner from "@/components/common/LoadingSpinner";

export const metadata = {
  title: "견적 요청 | 인테리어 모아",
  description:
    "인테리어 전문 업체에 무료 견적을 요청하세요. 사진을 첨부하면 더 정확한 견적을 받을 수 있습니다.",
};

export default function QuoteRequestPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      {/* Page Header */}
      <div className="mb-10">
        <h1 className="mb-3 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          무료 견적 요청
        </h1>
        <p className="text-lg text-[var(--text-muted)]">
          원하는 공간 정보를 입력하고 현장 사진을 첨부하면,
          <br className="hidden sm:inline" />
          전문 업체로부터 맞춤 견적을 받아보실 수 있습니다.
        </p>
      </div>

      <Suspense fallback={<LoadingSpinner />}>
        <QuoteForm />
      </Suspense>
    </div>
  );
}
