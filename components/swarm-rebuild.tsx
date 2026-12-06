"use client";

import * as React from "react";
import { Sparkles } from "lucide-react";

interface SwarmCursor {
  id: string;
  name: string;
  color: string;
  bgClass: string;
  x: number;
  y: number;
}

interface SelectionBox {
  id: string;
  top: number;
  left: number;
  width: number;
  height: number;
  label: string;
  dims: string;
  color: string;
}

const INITIAL_CURSORS: SwarmCursor[] = [
  {
    id: "c1",
    name: "Architect",
    color: "#8b5cf6",
    bgClass: "bg-violet-500",
    x: 18,
    y: 20,
  },
  {
    id: "c2",
    name: "UI Craft",
    color: "#10b981",
    bgClass: "bg-emerald-500",
    x: 80,
    y: 24,
  },
  {
    id: "c3",
    name: "Motion",
    color: "#f43f5e",
    bgClass: "bg-rose-500",
    x: 26,
    y: 72,
  },
  {
    id: "c4",
    name: "Styles",
    color: "#0ea5e9",
    bgClass: "bg-sky-500",
    x: 76,
    y: 68,
  },
];

export function SwarmRebuild() {
  const [visible, setVisible] = React.useState(false);
  const [cursors, setCursors] = React.useState<SwarmCursor[]>(INITIAL_CURSORS);
  const [box, setBox] = React.useState<SelectionBox | null>(null);

  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const blocks = Array.from(
      document.querySelectorAll<HTMLElement>("[data-swarm-block]")
    );
    if (blocks.length === 0) return;

    const builtSet = new WeakSet<HTMLElement>();
    const queue: HTMLElement[] = [];
    let processing = false;
    let stepCounter = 0;
    let idleHideTimer: number | null = null;
    const timers: number[] = [];

    // Prepare all blocks for smooth Swarm assembly
    blocks.forEach((el) => {
      el.style.transition =
        "opacity 520ms cubic-bezier(0.16, 1, 0.3, 1), transform 520ms cubic-bezier(0.16, 1, 0.3, 1)";
      el.style.opacity = "0.08";
      el.style.transform = "translateY(18px) scale(0.985)";
    });

    const processNext = () => {
      if (queue.length === 0) {
        processing = false;
        idleHideTimer = window.setTimeout(() => {
          setBox(null);
          setVisible(false);
        }, 420);
        return;
      }

      processing = true;
      if (idleHideTimer !== null) {
        window.clearTimeout(idleHideTimer);
        idleHideTimer = null;
      }

      const el = queue.shift()!;
      const rect = el.getBoundingClientRect();
      const vw = Math.max(window.innerWidth, 1);
      const vh = Math.max(window.innerHeight, 1);

      const label =
        el.getAttribute("data-swarm-label") || `Section ${stepCounter + 1}`;
      const cursorIndex = stepCounter % INITIAL_CURSORS.length;
      const activeColor = INITIAL_CURSORS[cursorIndex].color;
      stepCounter += 1;

      const targetX = Math.min(
        90,
        Math.max(10, ((rect.left + rect.width * 0.68) / vw) * 100)
      );
      const targetY = Math.min(
        84,
        Math.max(12, ((rect.top + Math.min(rect.height * 0.35, 130)) / vh) * 100)
      );

      setVisible(true);
      setCursors((prev) =>
        prev.map((c, idx) => {
          if (idx === cursorIndex) {
            return { ...c, x: targetX, y: targetY };
          }
          const offsetX = (idx - 1.5) * 14;
          const offsetY = idx % 2 === 0 ? -9 : 9;
          return {
            ...c,
            x: Math.min(92, Math.max(8, targetX + offsetX)),
            y: Math.min(86, Math.max(10, targetY + offsetY)),
          };
        })
      );

      setBox({
        id: `box-${stepCounter}`,
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        label,
        dims: `${Math.round(rect.width)} × ${Math.round(rect.height)}`,
        color: activeColor,
      });

      const tReveal = window.setTimeout(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0) scale(1)";
      }, 140);

      const tNext = window.setTimeout(() => {
        processNext();
      }, 420);

      timers.push(tReveal, tNext);
    };

    const enqueue = (el: HTMLElement) => {
      if (builtSet.has(el)) return;
      builtSet.add(el);
      queue.push(el);
      if (!processing) {
        processNext();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            enqueue(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    blocks.forEach((el) => observer.observe(el));

    // Keep box aligned if user scrolls while a box is briefly active
    const handleScroll = () => {
      setBox(null);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      timers.forEach((id) => window.clearTimeout(id));
      if (idleHideTimer !== null) window.clearTimeout(idleHideTimer);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] overflow-hidden transition-opacity duration-500 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Glowing Selection Bounding Box */}
      {box && (
        <div
          key={box.id}
          style={{
            top: box.top - 6,
            left: box.left - 6,
            width: box.width + 12,
            height: box.height + 12,
            borderColor: box.color,
            boxShadow: `0 0 0 1px ${box.color}33, 0 16px 48px -12px ${box.color}45`,
          }}
          className="fixed overflow-hidden rounded-3xl border-2 transition-all duration-300 ease-out"
        >
          {/* Soft Scanline Shimmer */}
          <div
            style={{
              background: `linear-gradient(180deg, transparent, ${box.color}1c, transparent)`,
            }}
            className="animate-swarm-scan absolute inset-x-0 h-1/2"
          />

          {/* Corner Handles */}
          <span
            style={{ borderColor: box.color }}
            className="absolute -left-1.5 -top-1.5 size-3 rounded-[3px] border-2 bg-background"
          />
          <span
            style={{ borderColor: box.color }}
            className="absolute -right-1.5 -top-1.5 size-3 rounded-[3px] border-2 bg-background"
          />
          <span
            style={{ borderColor: box.color }}
            className="absolute -bottom-1.5 -left-1.5 size-3 rounded-[3px] border-2 bg-background"
          />
          <span
            style={{ borderColor: box.color }}
            className="absolute -bottom-1.5 -right-1.5 size-3 rounded-[3px] border-2 bg-background"
          />

          {/* Floating Dimension Label */}
          <span
            style={{ backgroundColor: box.color }}
            className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium text-white shadow-md"
          >
            <Sparkles className="size-3" />
            {box.label}
            <span className="opacity-80">· {box.dims}</span>
          </span>
        </div>
      )}

      {/* Multiplayer Swarm Cursors */}
      {cursors.map((cursor) => (
        <div
          key={cursor.id}
          style={{
            left: `${cursor.x}%`,
            top: `${cursor.y}%`,
          }}
          className="fixed -translate-x-1 -translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            className="drop-shadow-lg"
          >
            <path
              d="M4 3L20 10.5L12.5 13L10 20.5L4 3Z"
              fill={cursor.color}
              stroke="white"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
          <span
            className={`ml-3 -mt-1 inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white shadow-md ${cursor.bgClass}`}
          >
            {cursor.name}
          </span>
        </div>
      ))}
    </div>
  );
}
