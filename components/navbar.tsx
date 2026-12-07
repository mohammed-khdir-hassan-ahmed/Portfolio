"use client";

import * as React from "react";
import { Globe } from "lucide-react";
import { useTheme } from "next-themes";
import GooeyNav from "@/components/GooeyNav";
import { ModeToggle } from "@/components/mode-toggle";
import { ViewCounter } from "@/components/view-counter";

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
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [lang, setLang] = React.useState<"EN" | "KU">("EN");

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleLanguage = () => {
    const next = lang === "EN" ? "KU" : "EN";
    setLang(next);
    document.documentElement.lang = next === "KU" ? "ckb" : "en";
    document.documentElement.dir = next === "KU" ? "rtl" : "ltr";
  };

  const navTheme = mounted && resolvedTheme === "light" ? "light" : "dark";

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4 sm:px-6">
      {/* Desktop Navbar with GooeyNav */}
      <div className="mx-auto hidden max-w-6xl items-center justify-center gap-3 md:flex">
        <a
          href="#about"
          aria-label="Mohammed Kh. Hassan"
          className="size-11 shrink-0 overflow-hidden rounded-full border border-border/70 bg-card/70 shadow-md backdrop-blur-xl"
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
            activeIndex={activeIndex}
            onChange={(index) => setActiveIndex(index)}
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

        <div className="flex shrink-0 items-center gap-2">
          <ViewCounter />
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Switch language"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border/80 bg-card/80 px-3 font-mono text-xs font-medium text-foreground shadow-sm backdrop-blur-xl transition-colors hover:bg-accent cursor-pointer"
          >
            <Globe className="size-3.5 text-violet-500" />
            <span>{lang === "EN" ? "KU" : "EN"}</span>
          </button>
          <ModeToggle />
        </div>
      </div>

      {/* Mobile Compact Bar: Logo + Language Switcher + Dark/Light Mode */}
      <div className="mx-auto max-w-md md:hidden">
        <div className="flex h-13 items-center justify-between rounded-full border border-border/70 bg-card/80 px-2.5 shadow-lg backdrop-blur-xl">
          <a href="#about" className="flex items-center gap-2.5 pr-2">
            <img
              src="/image/logo.png"
              alt="Mohammed Kh. Hassan"
              draggable={false}
              className="size-9 rounded-full object-cover ring-1 ring-border/70"
            />
            <span className="font-mono text-xs font-semibold tracking-tight">
              Mohammed Kh.
            </span>
          </a>

          <div className="flex items-center gap-1.5">
            <ViewCounter />
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Switch language"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border/80 bg-background/80 px-3 font-mono text-xs font-medium text-foreground transition-colors hover:bg-accent cursor-pointer"
            >
              <Globe className="size-3.5 text-violet-500" />
              <span>{lang === "EN" ? "KU" : "EN"}</span>
            </button>
            <ModeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
