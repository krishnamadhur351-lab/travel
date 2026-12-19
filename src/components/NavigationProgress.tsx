"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [navigating, setNavigating] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    setNavigating(false);
    setProgress(100);
    const t = setTimeout(() => setProgress(0), 250);
    return () => clearTimeout(t);
  }, [pathname, searchParams]);

  useEffect(() => {
    if (!navigating) return;
    setProgress(25);
    const t1 = setTimeout(() => setProgress(65), 180);
    const t2 = setTimeout(() => setProgress(85), 600);
    const safety = setTimeout(() => {
      setNavigating(false);
      setProgress(0);
    }, 8000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(safety);
    };
  }, [navigating]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        anchor.target === "_blank"
      ) {
        return;
      }
      const current =
        pathname + (searchParams.toString() ? `?${searchParams.toString()}` : "");
      if (href !== current) {
        setNavigating(true);
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [pathname, searchParams]);

  if (progress === 0) return null;

  return (
    <div className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-1 bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-[#e07a5f] via-[#f4a261] to-[#0f4c5c] transition-all duration-300 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
