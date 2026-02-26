import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";

import "./globals.css";
import SmoothScroll from "@/components/common/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { AuthProvider } from "@/contexts/AuthContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "인테리어 모아 | Interior Moa",
  description:
    "모든 인테리어 업체를 한 곳에 모아, 견적 비교부터 시공까지. 당신의 공간을 더 가치 있게 만들어 드립니다.",
  keywords: [
    "인테리어",
    "시공",
    "견적",
    "인테리어 업체",
    "인테리어 모아",
    "리모델링",
  ],
  openGraph: {
    title: "인테리어 모아 | Interior Moa",
    description: "모든 인테리어 업체를 한 곳에 모아, 견적 비교부터 시공까지.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased">
        <AuthProvider>
          <SmoothScroll>
            <Header />
            <main className="pt-[72px]">
              <Suspense
                fallback={
                  <div className="flex min-h-[60vh] items-center justify-center">
                    <LoadingSpinner size="lg" />
                  </div>
                }
              >
                {children}
              </Suspense>
            </main>
            <Footer />
          </SmoothScroll>
        </AuthProvider>
      </body>
    </html>
  );
}
