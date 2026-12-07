"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";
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
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    setMounted(true);
  }, []);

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

        <div className="shrink-0">
          <ModeToggle />
        </div>
      </div>

      {/* Mobile Collapsible Glass Navbar */}
      <div className="mx-auto max-w-md md:hidden">
        <div className="flex h-13 items-center justify-between rounded-full border border-border/70 bg-card/80 px-2.5 shadow-lg backdrop-blur-xl">
          <a
            href="#about"
            onClick={() => {
              setActiveIndex(0);
              setMobileOpen(false);
            }}
            className="flex items-center gap-2.5 pr-2"
          >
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
            <ModeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex size-9 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground transition-colors hover:bg-accent cursor-pointer"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Collapsible Dropdown Panel */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-out ${
            mobileOpen
              ? "mt-2 max-h-96 opacity-100"
              : "pointer-events-none max-h-0 opacity-0"
          }`}
        >
          <nav
            aria-label="Mobile navigation"
            className="rounded-3xl border border-border/70 bg-card/90 p-2 shadow-2xl backdrop-blur-xl"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => {
                        setActiveIndex(idx);
                        setMobileOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-violet-600 text-white shadow-sm"
                          : "text-foreground/80 hover:bg-accent hover:text-foreground"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`size-1.5 rounded-full ${
                          isActive ? "bg-white" : "bg-transparent"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
