"use client";

import { useEffect } from 'react';
import Link from 'next/link';

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error('[Weltudy] Critical application error:', error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F6F1E6] text-[#0E241C] font-sans flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-white rounded-3xl p-6 sm:p-10 border border-[#D8CEBA] shadow-xl text-center space-y-5">
          <span className="inline-block text-[#CA4E2B] text-xs font-bold uppercase tracking-widest">
            System Notice
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0E241C]">
            Unable to Load Page
          </h1>

          <p className="text-sm text-[#4B6358] leading-relaxed">
            A temporary application error occurred while rendering this page. Please reload or reach out to our China admissions WhatsApp desk (+86 130 6085 0167).
          </p>

          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="px-6 py-3 rounded-full bg-[#CA4E2B] text-white font-bold text-sm hover:bg-[#A53B1D] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
            <Link
              href="/"
              className="px-6 py-3 rounded-full bg-[#F6F1E6] text-[#0E241C] border border-[#D8CEBA] font-bold text-sm hover:bg-[#E5EFEA] transition-colors"
            >
              Return Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}

