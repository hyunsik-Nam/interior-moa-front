"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type {
  Member,
  LoginRequest,
  SignupRequest,
  ApiResponse,
  LoginResponse,
} from "@/types";
import {
  apiGet,
  apiPost,
  setTokens,
  clearTokens,
  getAccessToken,
} from "@/lib/api";

/* ── Context Type ──────────────────────────── */
interface AuthContextType {
  member: Member | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  login: (data: LoginRequest) => Promise<void>;
  signup: (data: SignupRequest) => Promise<void>;
  logout: () => Promise<void>;
  refreshMember: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/* ── Provider ──────────────────────────────── */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [member, setMember] = useState<Member | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshMember = useCallback(async () => {
    const token = getAccessToken();
    if (!token) {
      setMember(null);
      setIsLoading(false);
      return;
    }

    try {
      const res = await apiGet<ApiResponse<Member>>("/auth/me");
      if (res.success) {
        setMember(res.data);
      } else {
        setMember(null);
        clearTokens();
      }
    } catch {
      setMember(null);
      clearTokens();
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    refreshMember();
  }, [refreshMember]);

  const login = useCallback(async (data: LoginRequest) => {
    const res = await apiPost<ApiResponse<LoginResponse>>("/auth/login", data, {
      skipAuth: true,
    });
    if (res.success && res.data) {
      setTokens(res.data.tokens.access_token, res.data.tokens.refresh_token);
      setMember(res.data.member);
    } else {
      throw new Error(res.message || "로그인에 실패했습니다.");
    }
  }, []);

  const signup = useCallback(async (data: SignupRequest) => {
    const res = await apiPost<ApiResponse<LoginResponse>>(
      "/auth/signup",
      data,
      {
        skipAuth: true,
      }
    );
    if (res.success && res.data) {
      setTokens(res.data.tokens.access_token, res.data.tokens.refresh_token);
      setMember(res.data.member);
    } else {
      throw new Error(res.message || "회원가입에 실패했습니다.");
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiPost<ApiResponse<null>>("/auth/logout", {});
    } catch {
      // Ignore logout errors
    } finally {
      clearTokens();
      setMember(null);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        member,
        isLoggedIn: member !== null,
        isLoading,
        login,
        signup,
        logout,
        refreshMember,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/* ── Hook ──────────────────────────────────── */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
