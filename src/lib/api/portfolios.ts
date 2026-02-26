/* Interior Moa — Portfolio API */

import { apiGet, apiPost, apiPut, apiDelete } from "@/lib/api";
import type { ApiResponse, Portfolio, PortfolioCreateRequest } from "@/types";

export async function getPortfolios(companyId: string) {
  return apiGet<ApiResponse<Portfolio[]>>(
    `/companies/${companyId}/portfolios`,
    {
      skipAuth: true,
    }
  );
}

export async function getPortfolio(id: string) {
  return apiGet<ApiResponse<Portfolio>>(`/portfolios/${id}`, {
    skipAuth: true,
  });
}

export async function createPortfolio(
  companyId: string,
  data: PortfolioCreateRequest
) {
  return apiPost<ApiResponse<Portfolio>>(
    `/companies/${companyId}/portfolios`,
    data
  );
}

export async function updatePortfolio(
  id: string,
  data: Partial<PortfolioCreateRequest>
) {
  return apiPut<ApiResponse<Portfolio>>(`/portfolios/${id}`, data);
}

export async function deletePortfolio(id: string) {
  return apiDelete<ApiResponse<null>>(`/portfolios/${id}`);
}
