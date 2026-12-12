"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

interface GrainMassProps {
  className?: string;
  density?: number;
  speed?: number;
}

interface SilkParticle {
  x: number;
  y: number;
  layer: number;
  size: number;
  alpha: number;
  phase: number;
  speedFactor: number;
}

export function GrainMass({
  className,
  density = 950,
  speed = 0.00045,
}: GrainMassProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: 0.5, y: 0.5, active: false };

    const particles: SilkParticle[] = [];
    const layerCount = 5;

    const initParticles = () => {
      particles.length = 0;
      const isMobile = window.innerWidth < 768;
      const count = isMobile
        ? Math.min(120, Math.floor((width * height) / 4500))
        : Math.min(density, Math.max(420, Math.floor((width * height) / 1400)));
      for (let i = 0; i < count; i++) {
        const layer = i % layerCount;
        particles.push({
          x: Math.random(),
          y: Math.random(),
          layer,
          size: 0.8 + (layer / layerCount) * 1.45,
          alpha: 0.16 + (layer / layerCount) * 0.42,
          phase: Math.random() * Math.PI * 2,
          speedFactor: 0.65 + (layer / layerCount) * 0.8,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const isMobile = window.innerWidth < 768;
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    resize();
    window.addEventListener("resize", resize);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / Math.max(rect.width, 1);
      pointer.y = (e.clientY - rect.top) / Math.max(rect.height, 1);
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    // Palette per silk layer (adapts cleanly to dark & light mode)
    const darkPalette = [
      "139, 92, 246", // violet
      "99, 102, 241", // indigo
      "56, 189, 248", // sky
      "52, 211, 153", // emerald
      "196, 181, 253", // soft lavender grain
    ];

    const lightPalette = [
      "109, 40, 217", // deep violet
      "79, 70, 229", // indigo
      "2, 132, 199", // sky
      "5, 150, 105", // emerald
      "124, 58, 237", // violet accent
    ];

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = prefersReduced ? 0 : time * speed;
      const palette = isDark ? darkPalette : lightPalette;

      // Subtle billowing silk ribbon bands
      for (let l = 0; l < layerCount; l++) {
        const yBase = height * (0.24 + l * 0.13);
        const rgb = palette[l];
        ctx.beginPath();
        for (let x = 0; x <= width; x += 24) {
          const nx = x / width;
          const wave =
            Math.sin(nx * 4.2 + t * (1.2 + l * 0.25) + l * 1.1) * (28 + l * 8) +
            Math.cos(nx * 2.1 - t * 0.9 + l * 0.7) * 18;
          const y = yBase + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${rgb}, ${isDark ? 0.08 : 0.06})`;
        ctx.lineWidth = 28 + l * 6;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      // Flowing grain particles riding the layered silk field
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const layerOffset = p.layer * 0.14;

        // Horizontal drift
        if (!prefersReduced) {
          p.x += 0.00028 * p.speedFactor;
          if (p.x > 1.04) p.x = -0.04;
        }

        const nx = p.x;
        const silkY =
          0.22 +
          layerOffset +
          Math.sin(nx * 4.5 + t * (1.4 + p.layer * 0.2) + p.phase * 0.35) * 0.12 +
          Math.cos(nx * 2.4 - t * 0.85 + p.layer) * 0.07 +
          (p.y - 0.5) * 0.26;

        let px = nx * width;
        let py = silkY * height;

        // Gentle pointer billow interaction
        if (pointer.active) {
          const dx = px - pointer.x * width;
          const dy = py - pointer.y * height;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            const force = (1 - dist / 140) * 18;
            px += (dx / dist) * force;
            py += (dy / dist) * force;
          }
        }

        const rgb = palette[p.layer];
        const shimmer = 0.72 + 0.28 * Math.sin(t * 3 + p.phase);
        const alpha = p.alpha * shimmer * (isDark ? 0.9 : 0.65);

        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.fillRect(px, py, p.size, p.size);
      }

      if (window.innerWidth >= 768 && !prefersReduced) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [density, speed, isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        className
      )}
    />
  );
}
