/* Interior Moa — Quote API */

import { apiGet, apiPost, apiPatch } from "@/lib/api";
import type {
  ApiResponse,
  PaginatedResponse,
  Quote,
  QuoteStatus,
  QuoteRequestPayload,
} from "@/types";

/** 견적 요청 생성 (비회원 가능) */
export async function createQuote(data: QuoteRequestPayload) {
  return apiPost<ApiResponse<Quote>>("/quotes", data, { skipAuth: true });
}

/** 내 견적 목록 */
export async function getMyQuotes(params?: { page?: number; size?: number }) {
  return apiGet<ApiResponse<PaginatedResponse<Quote>>>("/quotes", {
    params: params as Record<string, string | number | boolean>,
  });
}

/** 견적 상세 */
export async function getQuote(id: string) {
  return apiGet<ApiResponse<Quote>>(`/quotes/${id}`);
}

/** 견적 상태 변경 (COMPANY) */
export async function updateQuoteStatus(id: string, status: QuoteStatus) {
  return apiPatch<ApiResponse<Quote>>(`/quotes/${id}/status`, { status });
}

/** 업체 수신 견적 목록 (COMPANY) */
export async function getCompanyQuotes(
  companyId: string,
  params?: { page?: number; size?: number }
) {
  return apiGet<ApiResponse<PaginatedResponse<Quote>>>(
    `/companies/${companyId}/quotes`,
    { params: params as Record<string, string | number | boolean> }
  );
}
