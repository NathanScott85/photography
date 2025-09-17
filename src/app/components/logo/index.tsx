"use client";
import React from "react";

type LogoProps = {
  invert?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeMap: Record<NonNullable<LogoProps["size"]>, string> = {
  sm: "text-[18px]",
  md: "text-[24px]",
  lg: "text-[32px]",
};

function Flourish({ className = "", strokeWidth = 1.5 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      className={className}
      width="64"
      height="12"
      viewBox="0 0 64 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M1 6 C 10 2, 22 2, 32 6 C 42 10, 54 10, 63 6"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Logo({ invert = false, size = "md", className = "" }: LogoProps) {
  const color = invert ? "text-white" : "text-gray-900";
  const sz = sizeMap[size];
  const accent = invert ? "text-indigo-300" : "text-indigo-700";
  return (
    <div className={`inline-flex items-center gap-3 ${color} ${className}`} aria-label="JDP logo wordmark">
      <span className={`font-display font-semibold tracking-wide ${sz}`}>
        <span>JD</span>
        <span className={`${accent}`}>P</span>
      </span>
    </div>
  );
}
