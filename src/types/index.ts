/* ===========================================
   Interior Moa — TypeScript Interfaces
   Aligned with Spring Boot backend
   =========================================== */

// ─── Member ─────────────────────────────────
export type MemberRole = "USER" | "COMPANY" | "ADMIN";

export interface Member {
  id: number;
  email: string;
  name: string;
  phone: string | null;
  role: MemberRole;
  profile_image_url: string | null;
  is_active: boolean;
  created_at: string;
}

// ─── Auth ───────────────────────────────────
export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  email: string;
  password: string;
  name: string;
  phone?: string;
  role?: MemberRole;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
}

export interface LoginResponse {
  tokens: AuthTokens;
  member: Member;
}

// ─── Company ───────────────────────────────
export interface Company {
  id: string;
  name: string;
  description: string | null;
  main_image_url: string | null;
  rating: number | null;
  categories: string[];
  address?: string | null;
  phone?: string | null;
  business_number?: string | null;
  is_verified?: boolean;
}

export interface CompanyCreateRequest {
  name: string;
  description?: string;
  main_image_url?: string;
  categories?: string[];
  address?: string;
  phone?: string;
  business_number?: string;
}

// ─── Portfolio ──────────────────────────────
export interface Portfolio {
  id: string;
  company_id: string;
  title: string;
  description?: string | null;
  images: string[];
  estimated_cost: number | null;
  space_type?: string | null;
  area_size?: number | null;
}

export interface PortfolioCreateRequest {
  title: string;
  description?: string;
  images?: string[];
  estimated_cost?: number;
  space_type?: string;
  area_size?: number;
}

// ─── Quote ──────────────────────────────────
export type QuoteStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED" | "REJECTED";

export interface Quote {
  id: string;
  user_id: string | null;
  company_id: string | null;
  company_name?: string;
  space_type: string;
  budget: number;
  details: string;
  status: QuoteStatus;
  images?: QuoteImage[];
  created_at: string;
  updated_at?: string;
}

// ─── Quote Image ────────────────────────────
export interface QuoteImage {
  id: string;
  quote_id: string;
  image_url: string;
}

// ─── Review ─────────────────────────────────
export interface Review {
  id: string;
  company_id: string;
  user_id: string;
  user_name?: string;
  quote_id?: string | null;
  rating: number;
  content: string;
  created_at: string;
}

export interface ReviewCreateRequest {
  rating: number;
  content: string;
  quote_id?: string;
}

// ─── Favorite ───────────────────────────────
export interface Favorite {
  id: string;
  user_id: string;
  company_id: string;
  company?: Company;
  created_at: string;
}

// ─── Notification ───────────────────────────
export type NotificationType = "QUOTE_STATUS" | "REVIEW" | "SYSTEM";

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  message: string;
  is_read: boolean;
  reference_id?: string | null;
  created_at: string;
}

// ─── Estimate (Portfolio-based) ─────────────
export interface Estimate extends Portfolio {
  company: Pick<Company, "id" | "name">;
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
  company_id?: string | null;
  space_type: string;
  budget: number;
  details: string;
  image_urls: string[];
}

// ─── Filter State ───────────────────────────
export interface CompanyFilterState {
  category: string | null;
  sub: string | null;
  detail: string | null;
  sortBy: "rating" | "name" | "newest";
  search: string;
}
