"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import PillNav from "@/components/PillNav";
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
        <div className="flex min-w-0 flex-1 justify-center">
          <PillNav
            logo={
              <img
                src="/image/logo.png"
                alt="Mohammed Kh. Hassan"
                draggable={false}
                className="size-full rounded-full object-cover"
              />
            }
            logoAlt="Mohammed Kh. Hassan"
            logoHref="#about"
            items={navItems}
            defaultActiveIndex={0}
            theme={navTheme}
            layout="split"
            itemStyle="pill"
            hoverEffect="fill"
            indicator="dot"
            surface="glass"
            size="md"
            highlightColor="#8b5cf6"
            highlightTextColor="#ffffff"
            style={{ "--pn-mark": "44px" } as React.CSSProperties}
          />
        </div>
        <div className="shrink-0">
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
