import React from 'react';

interface BrandLogoProps {
  variant?: 'default' | 'inverted';
  className?: string;
}

/**
 * Temporary Bera Study SVG brand mark & wordmark matching the user's palette
 * (Deep Forest Pine + Terracotta Sun + Warm Editorial Serif).
 * Replace this component's JSX with a Next/Image once the final Bera Study logo asset is ready.
 */
export default function BrandLogo({ variant = 'default', className = '' }: BrandLogoProps) {
  const isInverted = variant === 'inverted';
  const primaryColor = isInverted ? '#FFFFFF' : 'var(--bera-pine)';
  const accentColor = isInverted ? '#E6734D' : 'var(--bera-terracotta)';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 64 52"
        className="h-9 sm:h-10 w-auto shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Terracotta Sun / Horizon Marker */}
        <circle cx="24" cy="11" r="5.5" fill={accentColor} />
        {/* Left hillside with curved pathway cutout */}
        <path
          d="M8 44H21.5C21.5 34.5 23.2 28.5 26 24.5C22.2 28 15.5 35.5 8 44Z"
          fill={primaryColor}
        />
        {/* Right arched hill */}
        <path
          d="M27.5 18.5C27.5 18.5 31 24 30.5 31.5C30.1 37.2 28.5 41 28.5 44H50.5C49 27.5 39 18 27.5 18.5Z"
          fill={primaryColor}
        />
        {/* Ground baseline */}
        <rect x="4" y="42.5" width="52" height="5" rx="1.5" fill={primaryColor} />
      </svg>

      <span className="inline-flex items-baseline leading-none tracking-tight font-serif">
        <span
          className="text-xl sm:text-[24px] font-bold lowercase"
          style={{ color: primaryColor }}
        >
          wel
        </span>
        <span
          className="text-xl sm:text-[24px] font-bold lowercase"
          style={{ color: accentColor }}
        >
          tudy
        </span>
      </span>
    </span>
  );
}
