"use client";

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export type PageHeaderVariant = 'hero' | 'workspace' | 'editorial' | 'guide' | 'minimal' | 'pine';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  variant?: PageHeaderVariant;
  breadcrumbs?: BreadcrumbItem[];
  aside?: React.ReactNode;
  children?: React.ReactNode;
}

/**
 * Unified Deep Midnight Navy PageHeader across all Weltudy subpages.
 * Ensures every page below the white navbar has an unmistakable, consistent header banner
 * with max-w-7xl alignment, Home > Page breadcrumbs, and clear terracotta/gold accents.
 */
export default function PageHeader({
  title,
  description,
  eyebrow,
  variant = 'hero',
  breadcrumbs,
  aside,
  children,
}: PageHeaderProps) {
  const isWorkspace = variant === 'workspace' || variant === 'minimal';

  const isCentered = !aside;

  return (
    <section
      className={`bg-gradient-to-br from-bera-pineDark via-[#0D2148] to-bera-pine text-white pt-32 sm:pt-40 relative overflow-x-clip ${
        isWorkspace ? 'pb-12 sm:pb-16' : 'pb-14 sm:pb-20'
      }`}
    >
      {/* Unified PageHeader Dual Architectural Rings */}
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-16 sm:-bottom-36 sm:-left-24 w-64 h-64 sm:w-80 sm:h-80 rounded-full border-[28px] sm:border-[36px] border-white/5 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-16 sm:-top-36 sm:-right-20 w-72 h-72 sm:w-[400px] sm:h-[400px] rounded-full border-[32px] sm:border-[42px] border-[#CA522F]/15 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-24 sm:-top-44 sm:-right-28 w-[336px] h-[336px] sm:w-[464px] sm:h-[464px] rounded-full border border-amber-300/15 pointer-events-none"
      />
      <div
        className="absolute -top-32 right-0 w-[520px] h-[520px] rounded-full pointer-events-none opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)' }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] font-medium text-slate-300 mb-4 ${
              isCentered ? 'justify-center' : ''
            }`}
            aria-label="Breadcrumb"
          >
            {breadcrumbs.map((crumb, i) => (
              <React.Fragment key={crumb.label}>
                {i > 0 && <ChevronRight size={12} className="text-slate-400" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-amber-300 font-semibold">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        {isCentered ? (
          <div className="max-w-4xl mx-auto text-center">
            {eyebrow && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/95 text-xs font-semibold tracking-wide mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                <span>{eyebrow}</span>
              </div>
            )}
            <h1 className="text-[31px] sm:text-[42px] lg:text-[50px] font-extrabold text-white tracking-tight leading-[1.1]">
              {title}
            </h1>
            <div className="w-14 h-1 rounded-full bg-bera-terracotta mx-auto my-5" />
            {description && (
              <p className="text-[15px] sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl mx-auto">
                {description}
              </p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 min-w-0">
              {eyebrow && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/95 text-xs font-semibold tracking-wide mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                  <span>{eyebrow}</span>
                </div>
              )}
              <h1 className="text-[30px] sm:text-[40px] lg:text-[48px] font-extrabold text-white tracking-tight leading-[1.1]">
                {title}
              </h1>
              <div className="w-14 h-1 rounded-full bg-bera-terracotta my-4 sm:my-5" />
              {description && (
                <p className="text-[15px] sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
                  {description}
                </p>
              )}
            </div>
            <div className="lg:col-span-5 min-w-0 lg:flex lg:justify-end">{aside}</div>
          </div>
        )}

        {children && <div className="mt-7">{children}</div>}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-bera-terracotta via-amber-400 to-bera-pine" />
    </section>
  );
}
