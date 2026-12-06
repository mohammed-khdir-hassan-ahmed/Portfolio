"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import SpecularButton from "@/components/SpecularButton";

interface ThemeSpecularButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  className?: string;
}

export function ThemeSpecularButton({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className = "",
}: ThemeSpecularButtonProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(hover: none), (max-width: 1024px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const isDark = !mounted || resolvedTheme !== "light";

  const handleClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    if (onClick) onClick(e);
    if (href) {
      if (href.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          return;
        }
      }
      window.location.href = href;
    }
  };

  const isPrimary = variant === "primary";

  return (
    <SpecularButton
      size={size}
      radius={999}
      blur={12}
      tint={
        isPrimary
          ? isDark
            ? "#7c3aed"
            : "#5b21b6"
          : "#ffffff"
      }
      tintOpacity={
        isPrimary
          ? isDark
            ? 0.35
            : 0.92
          : isDark
            ? 0.08
            : 0.85
      }
      textColor={
        isPrimary
          ? "#ffffff"
          : isDark
            ? "#f4f4f5"
            : "#18181b"
      }
      lineColor={
        isPrimary
          ? "#ddd6fe"
          : isDark
            ? "#ffffff"
            : "#7c3aed"
      }
      baseColor={
        isPrimary
          ? "#7c3aed"
          : isDark
            ? "#52525b"
            : "#cbd5e1"
      }
      intensity={1}
      idleIntensity={0.4}
      shineSize={12}
      shineFade={36}
      thickness={1.3}
      glow={1}
      followMouse
      autoAnimate={isMobile}
      speed={0.45}
      proximity={250}
      onClick={handleClick}
      className={className}
    >
      {children}
    </SpecularButton>
  );
}
