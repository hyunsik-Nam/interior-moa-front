/* ===========================================
   Interior Moa — TypeScript Interfaces
   Aligned with Spring Boot / Supabase schema
   =========================================== */

// ─── Company ───────────────────────────────
export interface Company {
  id: string;
  name: string;
  description: string | null;
  main_image_url: string | null;
  rating: number | null;
  tags: string[];
}

// ─── Portfolio ──────────────────────────────
export interface Portfolio {
  id: string;
  company_id: string;
  title: string;
  images: string[];
  estimated_cost: number | null;
}

// ─── Quote ──────────────────────────────────
export type QuoteStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED" | "REJECTED";

export interface Quote {
  id: string;
  user_id: string | null;
  company_id: string;
  space_type: string;
  budget: number;
  details: string;
  status: QuoteStatus;
  created_at: string;
}

// ─── Quote Image ────────────────────────────
export interface QuoteImage {
  id: string;
  quote_id: string;
  image_url: string;
}

// ─── API Response Wrappers ──────────────────
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

// ─── Form Payloads ──────────────────────────
export interface QuoteRequestPayload {
  company_id: string;
  space_type: string;
  budget: number;
  details: string;
  image_urls: string[];
}

// ─── Filter State ───────────────────────────
export interface CompanyFilterState {
  tags: string[];
  sortBy: "rating" | "name" | "newest";
  search: string;
}
