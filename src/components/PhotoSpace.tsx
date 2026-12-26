"use client";

import React, { useState } from 'react';
import Image from 'next/image';

interface PhotoSpaceProps {
  title: string;
  subtitle?: string;
  badge?: string;
  aspectRatio?: string;
  fallbackSrc?: string;
  className?: string;
  priority?: boolean;
  captionClassName?: string;
  hideTopBadge?: boolean;
  objectPosition?: string;
  sizes?: string;
  unoptimized?: boolean;
}

export default function PhotoSpace({
  title,
  aspectRatio = "aspect-[16/10]",
  fallbackSrc,
  className = "",
  priority = false,
  objectPosition,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 800px",
  unoptimized = false,
}: PhotoSpaceProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`group relative w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-bera-sand bg-bera-cream shadow-card transition-all duration-500 hover:shadow-card-hover ${aspectRatio} ${className}`}
    >
      {fallbackSrc && !hasError ? (
        <Image
          src={fallbackSrc}
          alt={title}
          fill
          unoptimized={unoptimized}
          priority={priority}
          sizes={sizes}
          style={objectPosition ? { objectPosition } : undefined}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 select-none"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-bera-pineDark p-6 text-center text-bera-ivory">
          <p className="text-sm font-semibold text-bera-cream/85">{title}</p>
        </div>
      )}
    </div>
  );
}
