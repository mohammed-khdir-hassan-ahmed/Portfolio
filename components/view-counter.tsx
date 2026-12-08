"use client";

import * as React from "react";
import { Eye } from "lucide-react";

// Singleton promise so desktop + mobile instances only record ONCE (+1) per page load
let viewCountPromise: Promise<number | null> | null = null;

function mapSamsungCode(code: string): string {
  const upper = code.toUpperCase();
  const map: Record<string, string> = {
    "SM-S938": "Samsung Galaxy S25 Ultra",
    "SM-S936": "Samsung Galaxy S25+",
    "SM-S931": "Samsung Galaxy S25",
    "SM-S928": "Samsung Galaxy S24 Ultra",
    "SM-S926": "Samsung Galaxy S24+",
    "SM-S921": "Samsung Galaxy S24",
    "SM-S918": "Samsung Galaxy S23 Ultra",
    "SM-S916": "Samsung Galaxy S23+",
    "SM-S911": "Samsung Galaxy S23",
    "SM-S908": "Samsung Galaxy S22 Ultra",
    "SM-S906": "Samsung Galaxy S22+",
    "SM-S901": "Samsung Galaxy S22",
    "SM-G998": "Samsung Galaxy S21 Ultra",
    "SM-A556": "Samsung Galaxy A55",
    "SM-A546": "Samsung Galaxy A54",
    "SM-A536": "Samsung Galaxy A53",
    "SM-A356": "Samsung Galaxy A35",
    "SM-A346": "Samsung Galaxy A34",
    "SM-A155": "Samsung Galaxy A15",
    "SM-F956": "Samsung Galaxy Z Fold6",
    "SM-F946": "Samsung Galaxy Z Fold5",
    "SM-F741": "Samsung Galaxy Z Flip6",
  };
  for (const [prefix, name] of Object.entries(map)) {
    if (upper.startsWith(prefix)) return name;
  }
  return /^SM-/i.test(code) ? `Samsung ${code}` : code;
}

function detectIPhoneModel(): string | undefined {
  if (typeof navigator === "undefined" || typeof window === "undefined") {
    return undefined;
  }
  const ua = navigator.userAgent || "";
  if (!/iPhone/i.test(ua)) return undefined;

  const w = Math.min(window.screen.width, window.screen.height);
  const h = Math.max(window.screen.width, window.screen.height);
  const dpr = Math.round(window.devicePixelRatio || 1);
  const key = `${w}x${h}@${dpr}`;

  const iphoneMap: Record<string, string> = {
    "440x956@3": "iPhone 16 Pro Max",
    "402x874@3": "iPhone 16 Pro",
    "430x932@3": "iPhone 14 Pro Max",
    "393x852@3": "iPhone 15 Pro",
    "428x926@3": "iPhone 13 Pro Max",
    "390x844@3": "iPhone 13",
    "414x896@3": "iPhone 11 Pro Max",
    "414x896@2": "iPhone 11",
    "375x812@3": "iPhone 11 Pro",
    "414x736@3": "iPhone 8 Plus",
    "375x667@2": "iPhone SE",
  };

  return iphoneMap[key] || "iPhone";
}

async function detectClientDeviceModel(): Promise<string | undefined> {
  const iphone = detectIPhoneModel();
  if (iphone) return iphone;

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
        return mapSamsungCode(model);
      }
    }
  } catch {
    // Fallback to server-side User-Agent parsing
  }
  return undefined;
}

async function sendVisit(
  payload: Record<string, string | undefined>
): Promise<{ id?: number; count?: number } | null> {
  const res = await fetch("/api/visits", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { id?: number; count?: number };
  return typeof data.count === "number" ? data : null;
}

function requestOptionalGpsUpdate(visitId: number | undefined) {
  if (
    !visitId ||
    typeof navigator === "undefined" ||
    !("geolocation" in navigator)
  ) {
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      fetch("/api/visits", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: visitId,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        }),
        cache: "no-store",
      }).catch(() => {});
    },
    () => {
      // User declined or GPS unavailable — keep IP approximate location
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
  );
}

function recordVisitOnce(): Promise<number | null> {
  if (viewCountPromise) return viewCountPromise;

  viewCountPromise = (async () => {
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
      if (first?.count !== undefined) {
        requestOptionalGpsUpdate(first.id);
        return first.count;
      }
      await new Promise((r) => setTimeout(r, 800));
      const second = await sendVisit(payload);
      if (second?.count !== undefined) {
        requestOptionalGpsUpdate(second.id);
        return second.count;
      }
      return null;
    } catch {
      try {
        await new Promise((r) => setTimeout(r, 800));
        const retry = await sendVisit(payload);
        if (retry?.count !== undefined) {
          requestOptionalGpsUpdate(retry.id);
          return retry.count;
        }
        return null;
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
