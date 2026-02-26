/* Interior Moa — Favorite API */

import { apiGet, apiPost, apiDelete } from "@/lib/api";
import type { ApiResponse, Favorite } from "@/types";

/** 내 찜 목록 */
export async function getFavorites() {
  return apiGet<ApiResponse<Favorite[]>>("/favorites");
}

/** 찜 추가 */
export async function addFavorite(companyId: string) {
  return apiPost<ApiResponse<Favorite>>(`/favorites/${companyId}`, {});
}

/** 찜 해제 */
export async function removeFavorite(companyId: string) {
  return apiDelete<ApiResponse<null>>(`/favorites/${companyId}`);
}
