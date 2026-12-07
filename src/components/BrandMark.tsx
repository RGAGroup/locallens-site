import React from "react";

export function BrandMark({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="LocalLens"
    >
      <defs>
        <linearGradient
          id="ll-site-bg"
          x1="0"
          y1="0"
          x2="40"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient
          id="ll-site-ring"
          x1="8"
          y1="8"
          x2="32"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill="url(#ll-site-bg)" />
      <circle
        cx="20"
        cy="20"
        r="10.5"
        stroke="url(#ll-site-ring)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeDasharray="46 18"
      />
      <circle cx="20" cy="20" r="4.5" fill="url(#ll-site-ring)" />
      <circle cx="27.5" cy="12.5" r="2.7" fill="#F97316" />
    </svg>
  );
}
