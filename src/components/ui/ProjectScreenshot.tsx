"use client";

import { useEffect, useState } from "react";

export function ProjectScreenshot({
  src,
  alt,
  hint,
  priority,
}: {
  src: string;
  alt: string;
  hint: string;
  priority?: boolean;
}) {
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    const preloader = new Image();
    preloader.onload = () => {
      if (!cancelled) setStatus("ok");
    };
    preloader.onerror = () => {
      if (!cancelled) setStatus("error");
    };
    preloader.src = src;

    return () => {
      cancelled = true;
    };
  }, [src]);

  if (status !== "ok") {
    return (
      <div className="flex min-h-[220px] w-full items-center justify-center rounded-2xl border border-white/8 bg-[rgba(255,255,255,0.03)] p-6 text-center backdrop-blur-sm">
        <div>
          <p className="text-sm font-medium text-white/80">Screenshot pendiente</p>
          <p className="mt-2 font-mono text-xs text-white/40">{hint}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/8 bg-white/5">
      <img
        src={src}
        alt={alt}
        className="h-auto w-full"
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
}
