/* Interior Moa — Company API */

import { apiGet, apiPost, apiPut, apiDelete } from "@/lib/api";
import type {
  ApiResponse,
  PaginatedResponse,
  Company,
  CompanyCreateRequest,
} from "@/types";

export async function getCompanies(params?: {
  page?: number;
  size?: number;
  search?: string;
  tags?: string;
  sortBy?: string;
}) {
  return apiGet<ApiResponse<PaginatedResponse<Company>>>("/companies", {
    params: params as Record<string, string | number | boolean>,
    skipAuth: true,
  });
}

export async function getCompany(id: string) {
  return apiGet<ApiResponse<Company>>(`/companies/${id}`, { skipAuth: true });
}

export async function createCompany(data: CompanyCreateRequest) {
  return apiPost<ApiResponse<Company>>("/companies", data);
}

export async function updateCompany(
  id: string,
  data: Partial<CompanyCreateRequest>
) {
  return apiPut<ApiResponse<Company>>(`/companies/${id}`, data);
}

export async function deleteCompany(id: string) {
  return apiDelete<ApiResponse<null>>(`/companies/${id}`);
}
