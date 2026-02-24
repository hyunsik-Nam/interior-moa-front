"use client";

import { motion } from "framer-motion";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
}

const sizeMap = {
  sm: "h-6 w-6",
  md: "h-10 w-10",
  lg: "h-16 w-16",
};

export default function LoadingSpinner({
  size = "md",
  label = "불러오는 중...",
}: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12">
      {/* Animated circles */}
      <div className="relative">
        <motion.div
          className={`${sizeMap[size]} rounded-full border-2 border-main-2/30`}
          style={{ borderTopColor: "var(--color-main-2)" }}
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className={`absolute inset-1 rounded-full border-2 border-main-3/20`}
          style={{ borderBottomColor: "var(--color-main-3)" }}
          animate={{ rotate: -360 }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>
      {label && (
        <motion.p
          className="text-sm text-[var(--text-muted)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {label}
        </motion.p>
      )}
    </div>
  );
}
