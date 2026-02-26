"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface TagInfo {
  label: string;
  emoji: string;
  gradient: string;
  activeText?: string;
}

const ALL_TAGS: TagInfo[] = [
  {
    label: "전체",
    emoji: "✨",
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
  },
  {
    label: "주거용",
    emoji: "🏡",
    gradient: "from-emerald-400 via-green-500 to-teal-600",
  },
  {
    label: "상업용",
    emoji: "🏬",
    gradient: "from-amber-400 via-orange-500 to-red-500",
  },
  {
    label: "미니멀",
    emoji: "◻️",
    gradient: "from-gray-400 via-slate-500 to-zinc-600",
  },
  {
    label: "모던",
    emoji: "🔷",
    gradient: "from-cyan-400 via-blue-500 to-indigo-600",
  },
  {
    label: "클래식",
    emoji: "👑",
    gradient: "from-yellow-400 via-amber-500 to-orange-600",
  },
  {
    label: "빈티지",
    emoji: "🕰️",
    gradient: "from-rose-400 via-pink-500 to-red-600",
  },
  {
    label: "스칸디나비안",
    emoji: "❄️",
    gradient: "from-sky-300 via-blue-400 to-indigo-500",
  },
  {
    label: "한옥",
    emoji: "🏯",
    gradient: "from-orange-400 via-red-500 to-rose-600",
  },
  {
    label: "오피스",
    emoji: "💼",
    gradient: "from-indigo-400 via-violet-500 to-purple-600",
  },
];

interface CompanyFilterProps {
  selectedTags: string[];
  onTagToggle: (tag: string) => void;
  onClear: () => void;
}

export default function CompanyFilter({
  selectedTags,
  onTagToggle,
  onClear,
}: CompanyFilterProps) {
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
    <div className="mb-10">
      <div className="mb-4 flex items-center gap-2">
        <span className="text-lg">🎨</span>
        <span className="text-sm font-bold text-[var(--text-primary)]">
          카테고리
        </span>
        {selectedTags.length > 0 && (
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

      {/* Scrollable Tags with Arrow Buttons */}
      <div className="flex items-center gap-2 pb-3">
        {/* Left Arrow — outside the scroll area */}
        <button
          onClick={() => scroll("left")}
          className={`hidden sm:flex flex-shrink-0 h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-card)] text-[var(--text-secondary)] shadow-md border border-[var(--border-color)] transition-all hover:scale-110 hover:shadow-lg ${
            canScrollLeft ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          aria-label="이전 카테고리"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Tags Container */}
        <div className="relative min-w-0 flex-1">
          {/* Left Fade */}
          {canScrollLeft && (
            <div className="pointer-events-none absolute left-0 top-0 z-[5] h-full w-8 bg-gradient-to-r from-[var(--bg-primary)] to-transparent" />
          )}

          <div
            ref={scrollRef}
            className="hide-scrollbar flex gap-3 overflow-x-auto scroll-smooth"
          >
            {ALL_TAGS.map((tag) => {
              const isActive =
                tag.label === "전체"
                  ? selectedTags.length === 0
                  : selectedTags.includes(tag.label);

              return (
                <motion.button
                  key={tag.label}
                  whileTap={{ scale: 0.92 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  onClick={() => onTagToggle(tag.label)}
                  className={`
                    flex items-center gap-2.5 whitespace-nowrap rounded-2xl px-5 py-3 text-sm font-bold
                    transition-all duration-200
                    ${
                      isActive
                        ? `bg-gradient-to-r ${tag.gradient} text-white shadow-lg shadow-black/15 ring-2 ring-white/20`
                        : "bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-color)] hover:border-[var(--border-hover)] hover:shadow-lg hover:shadow-black/5"
                    }
                  `}
                >
                  <span className="text-lg leading-none drop-shadow-sm">
                    {tag.emoji}
                  </span>
                  <span>{tag.label}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Right Fade */}
          {canScrollRight && (
            <div className="pointer-events-none absolute right-0 top-0 z-[5] h-full w-8 bg-gradient-to-l from-[var(--bg-primary)] to-transparent" />
          )}
        </div>

        {/* Right Arrow — outside the scroll area */}
        <button
          onClick={() => scroll("right")}
          className={`hidden sm:flex flex-shrink-0 h-9 w-9 items-center justify-center rounded-full bg-[var(--bg-card)] text-[var(--text-secondary)] shadow-md border border-[var(--border-color)] transition-all hover:scale-110 hover:shadow-lg ${
            canScrollRight ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          aria-label="다음 카테고리"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
