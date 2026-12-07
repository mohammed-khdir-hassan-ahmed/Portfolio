"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import SlingButton from "@/components/SlingButton";

export function ScrollToTopSling() {
  const { resolvedTheme } = useTheme();
  const [visible, setVisible] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDark = !mounted || resolvedTheme !== "light";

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
        ariaLabel="Back to top"
      />
    </div>
  );
}
