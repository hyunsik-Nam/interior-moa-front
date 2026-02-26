/* Interior Moa — Review API */

import { apiGet, apiPost, apiDelete } from "@/lib/api";
import type {
  ApiResponse,
  PaginatedResponse,
  Review,
  ReviewCreateRequest,
} from "@/types";

/** 업체 리뷰 목록 */
export async function getReviews(
  companyId: string,
  params?: { page?: number; size?: number }
) {
  return apiGet<ApiResponse<PaginatedResponse<Review>>>(
    `/companies/${companyId}/reviews`,
    {
      params: params as Record<string, string | number | boolean>,
      skipAuth: true,
    }
  );
}

/** 리뷰 작성 (USER) */
export async function createReview(
  companyId: string,
  data: ReviewCreateRequest
) {
  return apiPost<ApiResponse<Review>>(`/companies/${companyId}/reviews`, data);
}

/** 리뷰 삭제 */
export async function deleteReview(id: string) {
  return apiDelete<ApiResponse<null>>(`/reviews/${id}`);
}
