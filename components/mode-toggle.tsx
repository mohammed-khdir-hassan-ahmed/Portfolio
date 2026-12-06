"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle light/dark mode"
      className="relative rounded-full border-border/80 bg-background/80 backdrop-blur-sm"
    >
      {mounted ? (
        resolvedTheme === "dark" ? (
          <Sun className="size-4 text-amber-400 transition-transform duration-200" />
        ) : (
          <Moon className="size-4 text-zinc-700 transition-transform duration-200" />
        )
      ) : (
        <Sun className="size-4 opacity-0" />
      )}
    </Button>
  );
}
