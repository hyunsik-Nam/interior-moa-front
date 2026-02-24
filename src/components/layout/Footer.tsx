import Link from "next/link";
import { Building2, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  서비스: [
    { label: "업체 둘러보기", href: "/#companies" },
    { label: "견적 요청", href: "/quotes/request" },
    { label: "예상 견적 조회", href: "/quotes/estimate" },
  ],
  회사: [
    { label: "회사 소개", href: "#" },
    { label: "이용 약관", href: "#" },
    { label: "개인정보 처리방침", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-main-3 to-main-2">
                <span className="text-sm font-bold text-white">M</span>
              </div>
              <span className="text-xl font-bold text-[var(--text-primary)]">
                인테리어 모아
              </span>
            </div>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
              모든 인테리어 업체를 한 곳에 모아, 견적 비교부터 시공까지.
              당신의 공간을 더 가치 있게 만들어 드립니다.
            </p>
            <div className="space-y-2 text-sm text-[var(--text-muted)]">
              <div className="flex items-center gap-2">
                <Mail size={14} />
                <span>contact@interiormoa.kr</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <span>02-1234-5678</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={14} />
                <span>서울특별시 강남구 테헤란로 123</span>
              </div>
            </div>
          </div>

          {/* Link Groups */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--text-muted)] transition-colors hover:text-main-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-color)] pt-8 sm:flex-row">
          <p className="text-xs text-[var(--text-muted)]">
            &copy; {new Date().getFullYear()} 인테리어 모아. All rights
            reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Building2 size={14} />
            <span>Designed with care for your space</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
