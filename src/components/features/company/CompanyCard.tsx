"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Star, ArrowUpRight } from "lucide-react";
import type { Company } from "@/types";

interface CompanyCardProps {
  company: Company;
  index?: number;
}

export default function CompanyCard({ company, index = 0 }: CompanyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      <Link href={`/companies/${company.id}`}>
        <article className="glass-card group cursor-pointer">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden">
            {company.main_image_url ? (
              <Image
                src={company.main_image_url}
                alt={company.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                priority={index < 3}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-100 to-teal-200 dark:from-emerald-900/30 dark:to-teal-800/30">
                <span className="text-5xl font-bold text-emerald-600/30 dark:text-emerald-400/30">
                  {company.name.charAt(0)}
                </span>
              </div>
            )}

            {/* Rating badge */}
            {company.rating && (
              <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-xl bg-black/50 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                <Star size={12} className="fill-amber-400 text-amber-400" />
                <span>{company.rating.toFixed(1)}</span>
              </div>
            )}

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

            {/* Arrow button on hover */}
            <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-lg opacity-0 transition-all duration-300 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
              <ArrowUpRight size={18} strokeWidth={2.5} />
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <h3 className="mb-1.5 text-lg font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
              {company.name}
            </h3>
            {company.description && (
              <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {company.description}
              </p>
            )}

            {/* Tags */}
            {company.categories.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {company.categories.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </article>
      </Link>
    </motion.div>
  );
}
