"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { CATEGORIES } from "@/data/categoryData";
import type { Category, SubCategory } from "@/data/categoryData";

/* ── Filter selection state ──────────────────── */
export interface FilterSelection {
  category: string | null; // 대분류
  sub: string | null; // 중분류
  detail: string | null; // 소분류
}

interface CompanyFilterProps {
  selection: FilterSelection;
  onSelectionChange: (selection: FilterSelection) => void;
  onClear: () => void;
}

/* ── Scrollable Row (재사용) ─────────────────── */
function ScrollableRow({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    const ro = new ResizeObserver(checkScroll);
    ro.observe(el);

    return () => {
      el.removeEventListener("scroll", checkScroll);
      ro.disconnect();
    };
  }, [checkScroll]);

  // Re-check when children change
  useEffect(() => {
    // Small delay to let DOM update
    const t = setTimeout(checkScroll, 50);
    return () => clearTimeout(t);
  }, [children, checkScroll]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.6;
    el.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button
        onClick={() => scroll("left")}
        className={`hidden sm:flex flex-shrink-0 h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-card)] text-[var(--text-secondary)] shadow-md border border-[var(--border-color)] transition-all hover:scale-110 hover:shadow-lg ${
          canScrollLeft ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        aria-label="이전"
      >
        <ChevronLeft size={16} />
      </button>

      <div className="relative min-w-0 flex-1">
        {canScrollLeft && (
          <div className="pointer-events-none absolute left-0 top-0 z-[5] h-full w-8 bg-gradient-to-r from-[var(--bg-primary)] to-transparent" />
        )}

        <div
          ref={scrollRef}
          className="hide-scrollbar flex gap-2.5 overflow-x-auto scroll-smooth"
        >
          {children}
        </div>

        {canScrollRight && (
          <div className="pointer-events-none absolute right-0 top-0 z-[5] h-full w-8 bg-gradient-to-l from-[var(--bg-primary)] to-transparent" />
        )}
      </div>

      <button
        onClick={() => scroll("right")}
        className={`hidden sm:flex flex-shrink-0 h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-card)] text-[var(--text-secondary)] shadow-md border border-[var(--border-color)] transition-all hover:scale-110 hover:shadow-lg ${
          canScrollRight ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        aria-label="다음"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}

/* ── 애니메이션 variants ─────────────────────── */
const rowVariants = {
  hidden: { opacity: 0, height: 0, marginTop: 0 },
  visible: {
    opacity: 1,
    height: "auto",
    marginTop: 12,
    transition: { duration: 0.3, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    height: 0,
    marginTop: 0,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

/* ── Main Component ──────────────────────────── */
export default function CompanyFilter({
  selection,
  onSelectionChange,
  onClear,
}: CompanyFilterProps) {
  const { category, sub, detail } = selection;

  const activeCategory: Category | undefined = category
    ? CATEGORIES.find((c) => c.label === category)
    : undefined;

  const activeSub: SubCategory | undefined =
    activeCategory && sub
      ? activeCategory.subs.find((s) => s.label === sub)
      : undefined;

  const hasSelection = category !== null;

  /* ── Handlers ── */
  const selectCategory = (label: string) => {
    if (label === category) {
      // 같은거 클릭하면 토글 (해제)
      onSelectionChange({ category: null, sub: null, detail: null });
    } else {
      onSelectionChange({ category: label, sub: null, detail: null });
    }
  };

  const selectSub = (label: string) => {
    if (label === sub) {
      onSelectionChange({ ...selection, sub: null, detail: null });
    } else {
      onSelectionChange({ ...selection, sub: label, detail: null });
    }
  };

  const selectDetail = (label: string) => {
    if (label === detail) {
      onSelectionChange({ ...selection, detail: null });
    } else {
      onSelectionChange({ ...selection, detail: label });
    }
  };

  return (
    <div className="mb-10">
      {/* Header + Breadcrumb */}
      <div className="mb-4 flex items-center gap-2 flex-wrap">
        <span className="text-lg">🎨</span>
        <span className="text-sm font-bold text-[var(--text-primary)]">
          카테고리
        </span>

        {/* Breadcrumb */}
        {hasSelection && (
          <div className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
            <ChevronRight size={12} />
            <button
              onClick={() =>
                onSelectionChange({ category, sub: null, detail: null })
              }
              className={`rounded-md px-1.5 py-0.5 font-medium transition-colors ${
                sub
                  ? "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  : "text-[var(--text-primary)] font-bold"
              }`}
            >
              {category}
            </button>
            {sub && (
              <>
                <ChevronRight size={12} />
                <button
                  onClick={() =>
                    onSelectionChange({ category, sub, detail: null })
                  }
                  className={`rounded-md px-1.5 py-0.5 font-medium transition-colors ${
                    detail
                      ? "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      : "text-[var(--text-primary)] font-bold"
                  }`}
                >
                  {sub}
                </button>
              </>
            )}
            {detail && (
              <>
                <ChevronRight size={12} />
                <span className="font-bold text-[var(--text-primary)] px-1.5 py-0.5">
                  {detail}
                </span>
              </>
            )}
          </div>
        )}

        {/* 초기화 */}
        {hasSelection && (
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onClear}
            className="ml-auto flex items-center gap-1.5 rounded-full bg-red-500/10 px-3.5 py-1.5 text-xs font-bold text-red-500 transition-all hover:bg-red-500/20 dark:bg-red-400/10 dark:text-red-400"
          >
            <X size={12} />
            초기화
          </motion.button>
        )}
      </div>

      {/* ── 대분류 ── */}
      <ScrollableRow className="pb-1">
        {CATEGORIES.map((cat) => {
          const isActive = cat.label === category;
          return (
            <motion.button
              key={cat.label}
              whileTap={{ scale: 0.92 }}
              whileHover={{ scale: 1.05, y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              onClick={() => selectCategory(cat.label)}
              className={`
                flex items-center gap-2 whitespace-nowrap rounded-2xl px-4 py-2.5 text-sm font-bold
                transition-all duration-200
                ${
                  isActive
                    ? `bg-gradient-to-r ${cat.gradient} text-white shadow-lg shadow-black/15 ring-2 ring-white/20`
                    : "bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-color)] hover:border-[var(--border-hover)] hover:shadow-lg hover:shadow-black/5"
                }
              `}
            >
              <span className="text-base leading-none drop-shadow-sm">
                {cat.emoji}
              </span>
              <span>{cat.label}</span>
              {isActive && (
                <ChevronDown size={14} className="ml-0.5 opacity-70" />
              )}
            </motion.button>
          );
        })}
      </ScrollableRow>

      {/* ── 중분류 ── */}
      <AnimatePresence>
        {activeCategory && (
          <motion.div
            key={`sub-${category}`}
            variants={rowVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-[var(--text-muted)]">
                중분류
              </span>
            </div>
            <ScrollableRow>
              {activeCategory.subs.map((s) => {
                const isActive = s.label === sub;
                return (
                  <motion.button
                    key={s.label}
                    whileTap={{ scale: 0.92 }}
                    whileHover={{ scale: 1.04 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    onClick={() => selectSub(s.label)}
                    className={`
                      whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold
                      transition-all duration-200
                      ${
                        isActive
                          ? `bg-gradient-to-r ${activeCategory.gradient} text-white shadow-md`
                          : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-color)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-card)]"
                      }
                    `}
                  >
                    {s.label}
                  </motion.button>
                );
              })}
            </ScrollableRow>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 소분류 ── */}
      <AnimatePresence>
        {activeSub && activeSub.details.length > 0 && (
          <motion.div
            key={`detail-${sub}`}
            variants={rowVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-[var(--text-muted)]">
                소분류
              </span>
            </div>
            <ScrollableRow>
              {activeSub.details.map((d) => {
                const isActive = d === detail;
                return (
                  <motion.button
                    key={d}
                    whileTap={{ scale: 0.92 }}
                    whileHover={{ scale: 1.04 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    onClick={() => selectDetail(d)}
                    className={`
                      whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold
                      transition-all duration-200
                      ${
                        isActive
                          ? `bg-gradient-to-r ${
                              activeCategory!.gradient
                            } text-white shadow-md`
                          : "bg-[var(--bg-secondary)] text-[var(--text-muted)] border border-[var(--border-color)] hover:border-[var(--border-hover)] hover:text-[var(--text-secondary)]"
                      }
                    `}
                  >
                    {d}
                  </motion.button>
                );
              })}
            </ScrollableRow>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
