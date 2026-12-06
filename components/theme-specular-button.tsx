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
  const isDark = resolvedTheme !== "light";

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
      blur={10}
      tint={
        isPrimary
          ? "#7c3aed"
          : isDark
            ? "#ffffff"
            : "#0f172a"
      }
      tintOpacity={
        isPrimary
          ? isDark
            ? 0.28
            : 0.9
          : isDark
            ? 0.06
            : 0.06
      }
      textColor={
        isPrimary
          ? "#ffffff"
          : isDark
            ? "#f8fafc"
            : "#0f172a"
      }
      lineColor={
        isPrimary
          ? "#c4b5fd"
          : isDark
            ? "#ffffff"
            : "#6d28d9"
      }
      baseColor={
        isPrimary
          ? "#8b5cf6"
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
      proximity={250}
      onClick={handleClick}
      className={className}
    >
      {children}
    </SpecularButton>
  );
}
