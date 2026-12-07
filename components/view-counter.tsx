"use client";

import * as React from "react";
import { Eye } from "lucide-react";

const COUNTER_ENDPOINT =
  "https://api.counterapi.dev/v1/mohammed-kh-portfolio/views/up";
const STORAGE_KEY = "portfolio_view_count";
const BASE_VIEWS = 46;

// Singleton promise so desktop + mobile instances only increment ONCE (+1) per page load
let viewCountPromise: Promise<number> | null = null;

function fetchViewCountOnce(): Promise<number> {
  if (viewCountPromise) return viewCountPromise;

  viewCountPromise = (async () => {
    try {
      const res = await fetch(COUNTER_ENDPOINT, { cache: "no-store" });
      if (!res.ok) throw new Error("Counter API error");
      const data = (await res.json()) as { count?: number };
      if (typeof data.count === "number") {
        const total = BASE_VIEWS + data.count;
        try {
          window.localStorage.setItem(STORAGE_KEY, String(total));
        } catch {}
        return total;
      }
      throw new Error("Invalid count");
    } catch {
      try {
        const prev = Number(window.localStorage.getItem(STORAGE_KEY) || "0");
        const next = Math.max(prev + 1, BASE_VIEWS + 1);
        window.localStorage.setItem(STORAGE_KEY, String(next));
        return next;
      } catch {
        return BASE_VIEWS + 1;
      }
    }
  })();

  return viewCountPromise;
}

export function ViewCounter() {
  const [views, setViews] = React.useState<number | null>(null);

  React.useEffect(() => {
    let active = true;
    fetchViewCountOnce().then((count) => {
      if (active) setViews(count);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <span
      title="Total portfolio views"
      aria-label={views !== null ? `${views} views` : "Loading views"}
      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border/80 bg-card/80 px-3 font-mono text-xs font-medium text-foreground shadow-sm backdrop-blur-xl"
    >
      <Eye className="animate-eye-blink size-3.5 text-emerald-500" />
      <span className="tabular-nums">
        {views !== null ? views.toLocaleString("en-US") : "…"}
      </span>
    </span>
  );
}
