"use client";

import * as React from "react";
import { Eye } from "lucide-react";

// Singleton promise so desktop + mobile instances only record ONCE (+1) per page load
let viewCountPromise: Promise<number | null> | null = null;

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
      const hints = await Promise.race([
        nav.userAgentData.getHighEntropyValues(["model", "platform"]),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 1200)),
      ]);
      const model = hints?.model?.trim();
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

async function sendVisit(payload: Record<string, string | undefined>): Promise<number | null> {
  const res = await fetch("/api/visits", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { count?: number };
  return typeof data.count === "number" ? data.count : null;
}

function recordVisitOnce(): Promise<number | null> {
  if (viewCountPromise) return viewCountPromise;

  viewCountPromise = (async () => {
    // Clear any stale legacy localStorage counter from before Neon DB
    try {
      window.localStorage.removeItem("portfolio_view_count");
    } catch {}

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

    try {
      const first = await sendVisit(payload);
      if (first !== null) return first;
      // Retry once after a short delay if the first request had a transient error
      await new Promise((r) => setTimeout(r, 800));
      return await sendVisit(payload);
    } catch {
      try {
        await new Promise((r) => setTimeout(r, 800));
        return await sendVisit(payload);
      } catch {
        return null;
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
      if (active && count !== null) setViews(count);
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
