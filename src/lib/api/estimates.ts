/* Interior Moa — Estimate API */

import { apiGet } from "@/lib/api";
import type { ApiResponse, PaginatedResponse, Estimate } from "@/types";

/** 예상 견적 검색 (포트폴리오 기반) */
export async function getEstimates(params?: {
  search?: string;
  spaceType?: string;
  minCost?: number;
  maxCost?: number;
  page?: number;
  size?: number;
}) {
  return apiGet<ApiResponse<PaginatedResponse<Estimate>>>("/estimates", {
    params: params as Record<string, string | number | boolean>,
    skipAuth: true,
  });
}
