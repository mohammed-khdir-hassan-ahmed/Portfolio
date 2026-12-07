"use client";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { motion, AnimatePresence } from "motion/react";

import { useEffect, useState } from "react";

export type Testimonial = {
  quote?: string;
  name: string;
  designation: string;
  src: string;
};

const rotateAngles = [-5, 4, -3, 5, -4];

export const AnimatedTestimonials = ({
  testimonials,
  autoplay = false,
}: {
  testimonials: Testimonial[];
  autoplay?: boolean;
}) => {
  const [active, setActive] = useState(0);

  const handleNext = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const isActive = (index: number) => {
    return index === active;
  };

  useEffect(() => {
    if (autoplay) {
      const interval = setInterval(handleNext, 5000);
      return () => clearInterval(interval);
    }
  }, [autoplay]);

  const randomRotateY = (index: number) => {
    return rotateAngles[index % rotateAngles.length];
  };

  return (
    <>
      <div className="group w-full rounded-[28px] border border-border/70 bg-card/70 p-4 font-sans antialiased shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-violet-500/35 hover:shadow-xl hover:shadow-violet-500/5 sm:p-6">
        <div className="relative flex flex-col gap-5">
          {/* Sleek Browser-Framed Stacked Project Screenshots */}
          <div className="relative aspect-[16/10] w-full">
            <span className="pointer-events-none absolute right-3 top-3 z-50 rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white backdrop-blur-md">
              {active + 1} / {testimonials.length}
            </span>

            <AnimatePresence>
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={`${testimonial.src}-${index}`}
                  initial={{
                    opacity: 0,
                    scale: 0.92,
                    z: -100,
                    rotate: randomRotateY(index),
                  }}
                  animate={{
                    opacity: isActive(index) ? 1 : 0.55,
                    scale: isActive(index) ? 1 : 0.94,
                    z: isActive(index) ? 0 : -100,
                    rotate: isActive(index) ? 0 : randomRotateY(index),
                    zIndex: isActive(index)
                      ? 40
                      : testimonials.length + 2 - index,
                    y: isActive(index) ? [0, -32, 0] : 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.92,
                    z: 100,
                    rotate: randomRotateY(index),
                  }}
                  transition={{
                    duration: 0.4,
                    ease: "easeInOut",
                  }}
                  onClick={() => isActive(index) && handleNext()}
                  className="absolute inset-0 origin-bottom cursor-pointer"
                >
                  <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-background shadow-xl">
                    {/* Minimal macOS Browser Bar */}
                    <div className="flex h-7 shrink-0 items-center gap-1.5 border-b border-border/60 bg-secondary/70 px-3">
                      <span className="size-2 rounded-full bg-rose-400/90" />
                      <span className="size-2 rounded-full bg-amber-400/90" />
                      <span className="size-2 rounded-full bg-emerald-400/90" />
                      <span className="ml-2 truncate font-mono text-[10px] text-muted-foreground">
                        {testimonial.name}
                      </span>
                    </div>
                    {/* Crisp Edge-to-Edge Screenshot */}
                    <div className="relative flex-1 overflow-hidden bg-muted/30">
                      <img
                        src={testimonial.src}
                        alt={testimonial.name}
                        width={960}
                        height={600}
                        draggable={false}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Project Name + Prev/Next Arrows */}
          <div className="flex items-center justify-between gap-4 pt-1">
            <motion.div
              key={active}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="min-w-0"
            >
              <h3 className="truncate text-lg font-bold tracking-tight text-foreground sm:text-xl">
                {testimonials[active].name}
              </h3>
              <p className="truncate font-mono text-xs text-muted-foreground">
                {testimonials[active].designation}
              </p>
            </motion.div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="group/button flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-background/90 shadow-sm transition-all hover:border-violet-500/40 hover:bg-accent active:scale-95 cursor-pointer"
              >
                <IconArrowLeft className="h-5 w-5 text-foreground transition-transform duration-300 group-hover/button:-translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="group/button flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-background/90 shadow-sm transition-all hover:border-violet-500/40 hover:bg-accent active:scale-95 cursor-pointer"
              >
                <IconArrowRight className="h-5 w-5 text-foreground transition-transform duration-300 group-hover/button:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
