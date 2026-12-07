"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import SlingButton from "@/components/SlingButton";

const RING_SIZE = 74;
const RING_STROKE = 3;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function ScrollToTopSling() {
  const { resolvedTheme } = useTheme();
  const [visible, setVisible] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
          : 0;
      setProgress(pct);
      setVisible(scrollTop > 260);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const isDark = !mounted || resolvedTheme !== "light";
  const dashOffset =
    RING_CIRCUMFERENCE - (progress / 100) * RING_CIRCUMFERENCE;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className={`fixed right-4 top-1/2 z-50 -translate-y-1/2 transition-all duration-300 md:bottom-6 md:right-6 md:top-auto md:translate-y-0 ${
        visible
          ? "scale-100 opacity-100"
          : "pointer-events-none scale-90 opacity-0"
      }`}
    >
      <div className="relative flex items-center justify-center">
        {/* Circular Scroll Progress Ring around the SlingButton */}
        <svg
          width={RING_SIZE}
          height={RING_SIZE}
          viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
          aria-hidden="true"
          className="pointer-events-none absolute -rotate-90"
        >
          <circle
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={RING_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth={RING_STROKE}
            className="text-border/50"
          />
          <circle
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={RING_RADIUS}
            fill="none"
            stroke="#8b5cf6"
            strokeWidth={RING_STROKE}
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            className="transition-[stroke-dashoffset] duration-100 ease-out"
          />
        </svg>

        <SlingButton
          onSend={scrollToTop}
          padColor={isDark ? "#f5f5f5" : "#18181b"}
          iconColor={isDark ? "#18181b" : "#ffffff"}
          accentColor="#8b5cf6"
          wellColor={isDark ? "#27272a" : "#e4e4e7"}
          bandColor={isDark ? "#52525b" : "#a1a1aa"}
          size={52}
          strokeWidth={3}
          armAt={44}
          maxPull={140}
          launchSpeed={2600}
          recoil={0.2}
          flight={110}
          particles={14}
          spread={60}
          axis="any"
          tapSends
          ariaLabel={`Back to top (${Math.round(progress)}%)`}
        />
      </div>
    </div>
  );
}
