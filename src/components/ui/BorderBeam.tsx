"use client";

import { useRef, useEffect } from "react";

interface BorderBeamProps {
  size?: number;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
  className?: string;
}

export function BorderBeam({
  size = 200,
  duration = 12,
  colorFrom = "#00ff88",
  colorTo = "#a855f7",
  className = "",
}: BorderBeamProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden ${className}`}
      aria-hidden
    >
      <div
        className="absolute inset-[-1px] rounded-[inherit]"
        style={{
          background: `conic-gradient(from 0deg, transparent 0deg, transparent 240deg, ${colorFrom} 280deg, ${colorTo} 320deg, transparent 360deg)`,
          animation: `spin ${duration}s linear infinite`,
        }}
      />
      {/* Mask the inside */}
      <div className="absolute inset-[1px] rounded-[inherit] bg-inherit" />
    </div>
  );
}
