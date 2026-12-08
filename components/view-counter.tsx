"use client";

import * as React from "react";
import { Eye } from "lucide-react";

const STORAGE_KEY = "portfolio_view_count";
const BASE_VIEWS = 0;

// Singleton promise so desktop + mobile instances only record ONCE (+1) per page load
let viewCountPromise: Promise<number> | null = null;

async function detectClientDeviceModel(): Promise<string | undefined> {
  try {
    const nav = navigator as Navigator & {
      userAgentData?: {
        getHighEntropyValues?: (
          hints: string[]
        ) => Promise<{ model?: string; platform?: string }>;
      };
    };
    if (nav.userAgentData?.getHighEntropyValues) {
      const hints = await nav.userAgentData.getHighEntropyValues([
        "model",
        "platform",
      ]);
      const model = hints.model?.trim();
      if (model) {
        if (/^SM-/i.test(model)) return `Samsung ${model}`;
        return model;
      }
    }
  } catch {
    // Fallback to server-side User-Agent parsing
  }
  return undefined;
}

function recordVisitOnce(): Promise<number> {
  if (viewCountPromise) return viewCountPromise;

  viewCountPromise = (async () => {
    try {
      const deviceModel = await detectClientDeviceModel();
      const payload = {
        screen:
          typeof window !== "undefined"
            ? `${window.screen.width}x${window.screen.height}`
            : "Unknown",
        language:
          typeof navigator !== "undefined" ? navigator.language : "Unknown",
        referrer:
          typeof document !== "undefined" && document.referrer
            ? document.referrer
            : "Direct",
        path:
          typeof window !== "undefined" ? window.location.pathname : "/",
        deviceModel,
      };

      const res = await fetch("/api/visits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        cache: "no-store",
      });

      if (!res.ok) throw new Error("Visits API error");
      const data = (await res.json()) as { count?: number };
      if (typeof data.count === "number") {
        try {
          window.localStorage.setItem(STORAGE_KEY, String(data.count));
        } catch {}
        return data.count;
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
    recordVisitOnce().then((count) => {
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
