"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import GooeyNav from "@/components/GooeyNav";
import { ModeToggle } from "@/components/mode-toggle";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const navTheme = mounted && resolvedTheme === "light" ? "light" : "dark";

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-3">
        <a
          href="#about"
          aria-label="Mohammed Kh. Hassan"
          className="hidden size-11 shrink-0 overflow-hidden rounded-full border border-border/70 bg-card/70 shadow-md backdrop-blur-xl sm:block"
        >
          <img
            src="/image/logo.png"
            alt="Mohammed Kh. Hassan"
            draggable={false}
            className="size-full object-cover"
          />
        </a>

        <div className="flex min-w-0 justify-center">
          <GooeyNav
            items={navItems}
            initialActiveIndex={0}
            theme={navTheme}
            color="#8b5cf6"
            activeTextColor="#ffffff"
            colors={["#8b5cf6", "#6366f1", "#0ea5e9"]}
            size="md"
            frame
            particleCount={15}
            spread={56}
            animationTime={600}
            timeVariance={300}
            gooeyness={0.5}
            wobble={0.5}
            hoverEffect
          />
        </div>

        <div className="shrink-0">
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
