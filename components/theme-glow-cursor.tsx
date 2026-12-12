"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import GlowCursor from "@/components/GlowCursor";

export function ThemeGlowCursor() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const check = () =>
      setIsMobile(
        window.innerWidth < 1024 ||
          window.matchMedia("(pointer: coarse)").matches
      );
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (!mounted) return null;

  const cursorTheme = resolvedTheme === "light" ? "light" : "dark";

  return (
    <div className="pointer-events-none fixed inset-0 z-40">
      <GlowCursor
        color={cursorTheme === "light" ? "#7c3aed" : "#5f8bff"}
        secondaryColor={cursorTheme === "light" ? "#0ea5e9" : "#8b5cf6"}
        intensity={1.3}
        trailWidth={3}
        linger={1.4}
        glow={1.2}
        clickBurst
        theme={cursorTheme}
        quality={isMobile ? "low" : "medium"}
      />
    </div>
  );
}
