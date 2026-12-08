"use client";

import * as React from "react";
import { useTheme } from "next-themes";

export function InteractiveBackground() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== "light";
  const glowRef = React.useRef<HTMLDivElement | null>(null);
  const gridRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchOrSmall =
      window.matchMedia("(pointer: coarse)").matches ||
      window.innerWidth < 1024;
    if (prefersReduced || isTouchOrSmall) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const animate = () => {
      currentX += (targetX - currentX) * 0.085;
      currentY += (targetY - currentY) * 0.085;

      const vw = Math.max(window.innerWidth, 1);
      const vh = Math.max(window.innerHeight, 1);
      const nx = currentX / vw;
      const ny = currentY / vh;

      // Dynamic hue shift based on cursor position
      const hue1 = Math.round(252 + nx * 42); // violet -> indigo/blue
      const hue2 = Math.round(188 + ny * 38); // cyan -> emerald

      if (glowRef.current) {
        glowRef.current.style.background = isDark
          ? `radial-gradient(620px circle at ${currentX}px ${currentY}px, hsla(${hue1}, 85%, 62%, 0.18), hsla(${hue2}, 80%, 55%, 0.09) 42%, transparent 72%)`
          : `radial-gradient(620px circle at ${currentX}px ${currentY}px, hsla(${hue1}, 85%, 60%, 0.14), hsla(${hue2}, 75%, 52%, 0.08) 42%, transparent 72%)`;
      }

      if (gridRef.current) {
        const mask = `radial-gradient(380px circle at ${currentX}px ${currentY}px, black 0%, transparent 75%)`;
        gridRef.current.style.maskImage = mask;
        gridRef.current.style.webkitMaskImage = mask;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [isDark]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Smooth Mouse-Following Color-Shifting Aurora */}
      <div
        ref={glowRef}
        className="absolute inset-0 transition-opacity duration-500"
      />

      {/* Mouse-Illuminated Architectural Grid */}
      <div
        ref={gridRef}
        className="bg-grid-pattern absolute inset-0 opacity-80 dark:opacity-90"
      />
    </div>
  );
}
