"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";

interface TagInfo {
  label: string;
  emoji: string;
  gradient: string;
  activeText?: string;
}

const ALL_TAGS: TagInfo[] = [
  { label: "전체",        emoji: "✨", gradient: "from-violet-500 via-purple-500 to-fuchsia-500" },
  { label: "주거용",      emoji: "🏡", gradient: "from-emerald-400 via-green-500 to-teal-600" },
  { label: "상업용",      emoji: "🏬", gradient: "from-amber-400 via-orange-500 to-red-500" },
  { label: "미니멀",      emoji: "◻️", gradient: "from-gray-400 via-slate-500 to-zinc-600" },
  { label: "모던",        emoji: "🔷", gradient: "from-cyan-400 via-blue-500 to-indigo-600" },
  { label: "클래식",      emoji: "👑", gradient: "from-yellow-400 via-amber-500 to-orange-600" },
  { label: "빈티지",      emoji: "🕰️", gradient: "from-rose-400 via-pink-500 to-red-600" },
  { label: "스칸디나비안", emoji: "❄️", gradient: "from-sky-300 via-blue-400 to-indigo-500" },
  { label: "한옥",        emoji: "🏯", gradient: "from-orange-400 via-red-500 to-rose-600" },
  { label: "오피스",      emoji: "💼", gradient: "from-indigo-400 via-violet-500 to-purple-600" },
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

      {/* Scrollable Tags */}
      <div className="hide-scrollbar -mx-1 flex gap-3 overflow-x-auto px-1 pb-3">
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
              <span className="text-lg leading-none drop-shadow-sm">{tag.emoji}</span>
              <span>{tag.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
